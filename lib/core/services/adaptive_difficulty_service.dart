import 'dart:convert';
import 'dart:math';

import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

export 'package:brightbound_adventures/core/naplan/question_bank.dart'
    show BankQuestion;

/// Chooses how hard questions are.
///
/// A child's age picks the NAPLAN year they start at. From there each subject
/// (numeracy, language, reading) moves by itself: strong answers climb
/// quickly, past the child's own year if they are ready, and a rough patch
/// steps back down.
class AdaptiveDifficultyService extends ChangeNotifier {
  static const _key = 'naplan_levels';

  /// Used until an age is given.
  static const defaultAge = 8;

  /// Right answers in a row that earn the next level. The first two climbs
  /// need fewer, so an advanced child is not stuck on easy work.
  static const _streakToRise = 5;
  static const _placementStreak = 3;

  int? _age;
  final Map<String, int> _levels = {};
  final Map<String, List<bool>> _recent = {};
  final Map<String, int> _changes = {};
  final Set<String> _sessions = {};
  SeenQuestions _seen = SeenQuestions();
  final Map<String, List<bool>> _history = {};
  final List<String> _again = [];
  bool _placed = false;
  bool _held = false;
  String? _focus;
  bool _initialized = false;

  bool get initialized => _initialized;

  /// Null until the player has said how old they are.
  int? get age => _age;

  /// True once the trail quest, or earlier play, has found the child's levels.
  bool get placed => _placed;

  /// True while a parent keeps the levels where they are.
  bool get held => _held;

  /// The subject a parent asked for more of, if any.
  String? get focus => _focus;

  /// The child's last answers in [subject], newest last, at most 40.
  List<bool> answersIn(String subject) => _history[subject] ?? const [];

  /// Skills missed lately, oldest first. A similar question comes back later.
  List<String> get toTryAgain => List.unmodifiable(_again);

  /// Keeps [skillId] for another go after a miss, or lets it go once a later
  /// question is right. Reading comes as whole texts, so it is left out.
  Future<void> tryAgain(String skillId, {required bool missed}) async {
    _again.remove(skillId);
    if (missed &&
        topicsFor(skillId).any((t) => subjectOf(t) != 'reading') &&
        skillTopics.containsKey(skillId)) {
      _again.add(skillId);
      if (_again.length > 5) _again.removeAt(0);
    }
    await _save();
  }

  Future<void> setHeld(bool held) async {
    _held = held;
    notifyListeners();
    await _save();
  }

  Future<void> setFocus(String? subject) async {
    _focus = subject;
    notifyListeners();
    await _save();
  }

  /// A parent's choice of level. It still moves later unless [held].
  Future<void> setLevel(String subject, int level) async {
    _levels[subject] = level.clamp(1, maxLevel);
    _recent[subject] = [];
    _placed = true;
    notifyListeners();
    await _save();
  }

  void _remember(String subject, Iterable<bool> answers) {
    final all = [...answersIn(subject), ...answers];
    _history[subject] = all.sublist(max(0, all.length - 40));
  }

  Future<void> initialize() async {
    if (_initialized) return;
    try {
      final prefs = await SharedPreferences.getInstance();
      final saved = prefs.getString(_key);
      if (saved != null) {
        final data = json.decode(saved) as Map<String, dynamic>;
        _age = data['age'] as int?;
        (data['levels'] as Map<String, dynamic>).forEach((subject, level) {
          if (subjects.contains(subject)) {
            _levels[subject] = (level as int).clamp(1, maxLevel);
          }
        });
        (data['recent'] as Map<String, dynamic>).forEach((subject, answers) {
          _recent[subject] = List<bool>.from(answers as List);
        });
        (data['changes'] as Map<String, dynamic>).forEach((subject, n) {
          _changes[subject] = n as int;
        });
        // Older saves have no answer. Levels that have moved are good enough.
        _placed = data['placed'] as bool? ?? _levels.isNotEmpty;
        _seen = SeenQuestions(List<int>.from(data['seen'] as List));
        _held = data['held'] as bool? ?? false;
        _focus = data['focus'] as String?;
        // Absent in older saves.
        _again.addAll(List<String>.from(data['again'] as List? ?? const []));
        (data['history'] as Map<String, dynamic>? ?? const {})
            .forEach((subject, answers) {
          _history[subject] = List<bool>.from(answers as List);
        });
      }
    } catch (e) {
      debugPrint('Error loading question levels: $e');
    }
    _initialized = true;
    notifyListeners();
  }

  /// Sets the age and starts every subject at that age's NAPLAN year.
  Future<void> setAge(int age) async {
    if (age == _age) return;
    _age = age;
    _levels.clear();
    _recent.clear();
    _changes.clear();
    _placed = false;
    notifyListeners();
    await _save();
  }

  /// Starts each subject at the level the trail quest found. The first climbs
  /// stay quick, in case it guessed low.
  Future<void> place(Map<String, int> found) async {
    found.forEach((subject, level) {
      if (!_held && subjects.contains(subject)) {
        _levels[subject] = level.clamp(1, maxLevel);
      }
    });
    _recent.clear();
    _changes.clear();
    _placed = true;
    notifyListeners();
    await _save();
  }

  int levelOf(String subject) =>
      _levels[subject] ?? startLevelFor(_age ?? defaultAge);

  /// True once a subject has climbed past the year for the child's age.
  bool isAheadOfAge(String subject) =>
      yearOf(levelOf(subject)) > yearOf(startLevelFor(_age ?? defaultAge));

  int getDifficultyForSkill(String skillId) => levelOf(subjectOfSkill(skillId));

  /// 'Year 5' for the quest badge. Null for skills NAPLAN has no test for.
  String? naplanLabelFor(String skillId) =>
      const [null, 'facts'].contains(skillTopics[skillId]?.first)
          ? null
          : 'Year ${yearOf(getDifficultyForSkill(skillId))}';

  /// The quest briefing's 1-5 challenge rating.
  int challengeFor(String skillId) =>
      getDifficultyForSkill(skillId).isEven ? 4 : 3;

  /// Movement games follow age only: spelling well does not make a child
  /// quicker at tapping.
  int get movementLevel => startLevelFor(_age ?? defaultAge);

  /// Deals questions at the child's level that they have not met lately.
  List<BankQuestion> questionsFor(
    String skillId, {
    int count = 10,
    bool singles = false,
    Random? random,
    int harder = 0,
  }) {
    final dealt = drawQuestions(
      skillId,
      levelOf: (subject) => min(maxLevel, levelOf(subject) + harder),
      count: count,
      singles: singles,
      seen: _seen,
      random: random,
    );
    _save();
    return dealt;
  }

  /// One question for something found in a place such as the reef.
  BankQuestion placeQuestion(({String place, String kind}) find,
      {Random? random, int harder = 0}) {
    final q = drawPlace(find.place, find.kind,
        levelOf: (subject) => min(maxLevel, levelOf(subject) + harder),
        seen: _seen,
        random: random);
    _save();
    return q;
  }

  /// Records one answer. Returns how the subject's level moved: 1, 0 or -1.
  Future<int> recordAnswer({
    required String skillId,
    required bool wasCorrect,
    String? subject,
  }) async {
    _remember(subject ?? subjectOfSkill(skillId), [wasCorrect]);
    final moved = _record(subject ?? subjectOfSkill(skillId), wasCorrect);
    notifyListeners();
    await _save();
    return moved;
  }

  /// Records a finished quest from its score. Calling it again for the same
  /// [sessionId] does nothing, so a reward retry cannot count twice.
  Future<int> recordSession({
    required String sessionId,
    required String skillId,
    required int correct,
    required int total,
  }) async {
    // Movement games score hits, which say nothing about NAPLAN skills.
    if (!skillTopics.containsKey(skillId) || total <= 0) return 0;
    if (!_sessions.add(sessionId)) return 0;
    final subject = subjectOfSkill(skillId);
    final score = correct / total;
    _remember(subject, List.generate(total, (i) => i < correct));
    if (_held) {
      notifyListeners();
      await _save();
      return 0;
    }
    final before = levelOf(subject);
    if (total >= 4 && score >= 0.8) {
      _move(subject, 1);
      // A perfect first quest means the starting year was too easy.
      if (score == 1 && _changes[subject]! <= 2) _move(subject, 1);
    } else if (total >= 4 && score < 0.4) {
      _move(subject, -1);
    }
    notifyListeners();
    await _save();
    return (levelOf(subject) - before).sign;
  }

  int _record(String subject, bool wasCorrect) {
    if (_held) return 0;
    final recent = _recent.putIfAbsent(subject, () => [])..add(wasCorrect);
    if (recent.length > 8) recent.removeAt(0);
    final need =
        (_changes[subject] ?? 0) < 2 ? _placementStreak : _streakToRise;
    bool lastAre(int n, bool value) =>
        recent.length >= n &&
        recent.sublist(recent.length - n).every((a) => a == value);
    final right = recent.where((a) => a).length;
    if (lastAre(need, true) || (recent.length == 8 && right >= 7)) {
      return _move(subject, 1);
    }
    if (lastAre(3, false) || (recent.length >= 6 && right <= 2)) {
      return _move(subject, -1);
    }
    return 0;
  }

  int _move(String subject, int by) {
    final from = levelOf(subject);
    final to = (from + by).clamp(1, maxLevel);
    _levels[subject] = to;
    _changes[subject] = (_changes[subject] ?? 0) + 1;
    // Old answers were about easier or harder questions, so start afresh.
    _recent[subject] = [];
    return to - from;
  }

  Future<void> _save() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString(
        _key,
        json.encode({
          'age': _age,
          'levels': _levels,
          'recent': _recent,
          'changes': _changes,
          'placed': _placed,
          'seen': _seen.keys,
          'held': _held,
          'focus': _focus,
          'history': _history,
          'again': _again,
        }),
      );
    } catch (e) {
      debugPrint('Error saving question levels: $e');
    }
  }
}
