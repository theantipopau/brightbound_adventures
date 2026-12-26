import 'dart:math';

import 'package:brightbound_adventures/core/models/skill_database.dart';
import 'package:brightbound_adventures/core/naplan/language_forms.dart';
import 'package:brightbound_adventures/core/naplan/language_items.dart';
import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';
import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/naplan/reading_australia.dart';
import 'package:brightbound_adventures/core/naplan/reading_evidence.dart';
import 'package:brightbound_adventures/core/naplan/reading_items.dart';
import 'package:flutter_test/flutter_test.dart';

/// American forms that must never reach an Australian child as correct
/// English. Wrong answers are not checked: a misspelling belongs there.
final _american = RegExp(
  r'\b(colou?r(?<!our)\w*|favorite\w*|neighbor\w*|behavior\w*|harbor\w*|'
  r'honor\w*|labor|center\w*|theater|liters?|(kilo|centi|milli)?meters?|'
  r'gray|math|mom|traveled|traveling|traveler|canceled|jewelry|aluminum|'
  r'\w+yze[ds]?|(organ|real|recogn|apolog|critic|memor|summar)ize\w*|'
  r'defense|offense|sidewalk|candy|cookies?|diapers?|soccer mom|fall leaves|'
  r'pajamas|plow|skeptical|catalog|quarters? \(coins?\)|dimes?|nickels?)\b',
  caseSensitive: false,
);

/// "1/2" and "0.5" look different but are both right.
bool _sameValue(String a, String b) {
  double? value(String s) {
    final n = s.replaceAll('−', '-').replaceAll(RegExp(r'[ \$]'), '');
    final parts = n.split('/');
    if (parts.length == 2) {
      final (top, bottom) =
          (double.tryParse(parts[0]), double.tryParse(parts[1]));
      return top == null || bottom == null ? null : top / bottom;
    }
    return double.tryParse(n);
  }

  final (x, y) = (value(a), value(b));
  return x != null && y != null && (x - y).abs() < 1e-9;
}

void main() {
  test('the topic names match the topics that have questions', () {
    expect(numeracyNames, numeracyTopics.keys.toSet());
    expect(languageNames, languageTopics.keys.toSet());
  });

  final topics = {...numeracyTopics, ...languageTopics, ...readingTopics};

  test('every topic makes fair questions at every level', () {
    final problems = <String>{};
    for (final MapEntry(key: topic, value: make) in topics.entries) {
      for (var level = 1; level <= maxLevel; level++) {
        final distinct = <String>{};
        for (var seed = 0; seed < 400; seed++) {
          final item = make(level, Random(seed));
          final where = '$topic $level: ${item.text.split('\n').last}';
          distinct.add(item.text + item.right);
          if (item.wrong.length < 2 || item.wrong.length > 3) {
            problems.add('$where has ${item.wrong.length} wrong answers');
          }
          final all = [item.right, ...item.wrong];
          if (all.map((o) => o.trim().toLowerCase()).toSet().length !=
                  all.length &&
              topic != 'punctuation') {
            problems.add('$where repeats an answer: $all');
          }
          if (all.toSet().length != all.length) {
            problems.add('$where repeats an answer: $all');
          }
          if (item.wrong.any((w) => _sameValue(w, item.right)) &&
              !item.text.contains('scientific')) {
            problems.add('$where has two right answers: $all');
          }
          for (final s in [item.text, item.why, ...all]) {
            if (s.trim().isEmpty || s.contains('null') || s.contains('NaN')) {
              problems.add('$where has a broken string: "$s"');
            }
          }
          final shown = '${item.text} ${item.right} ${item.why}';
          final american = _american.firstMatch(shown);
          if (topic != 'spelling' && american != null) {
            problems.add('$where uses "${american[0]}"');
          }
        }
        // A replayed reading quest moves on to other kinds of text.
        if (distinct.length < (readingTopics.containsKey(topic) ? 5 : 12)) {
          problems.add('$topic $level only has ${distinct.length} questions');
        }
      }
    }
    expect(problems.take(40).join('\n'), isEmpty);
  });

  test('written lines are well formed and spelling is Australian', () {
    final words = <String>{};
    for (final block in spellingLines.values) {
      for (final line in block.trim().split('\n')) {
        final row = line.split('|');
        expect(row, hasLength(5), reason: line);
        expect(row[4], contains('___'), reason: line);
        expect(_american.hasMatch(row[0]), isFalse, reason: line);
        expect(words.add(row[0]), isTrue, reason: '${row[0]} appears twice');
      }
    }
    for (final bank in [grammarLines, punctuationLines, vocabularyLines]) {
      for (final line in bank.values.expand((b) => b.trim().split('\n'))) {
        expect(line.split('|').length, inInclusiveRange(5, 6), reason: line);
      }
    }
    for (var level = 1; level <= maxLevel; level++) {
      final sets = readingSets(level);
      expect(sets.length, greaterThanOrEqualTo(30));
      expect(sets.every((s) => s.length == 5), isTrue);
      expect(sets.map((s) => s.first.text).toSet(), hasLength(sets.length));

      // Picking the longest choice must not be a way to score.
      final all = sets.expand((s) => s).toList();
      final longest =
          all.where((q) => q.wrong.every((w) => w.length < q.right.length));
      expect(longest.length / all.length, lessThan(.5), reason: 'level $level');
    }
  });

  test('the Australian texts are in play, and their evidence is in them', () {
    expect(australianTexts.keys, List.generate(maxLevel, (i) => i + 1));
    for (final MapEntry(key: level, value: texts) in australianTexts.entries) {
      final titles = [
        for (final l in texts.split('\n'))
          if (l.startsWith('# ')) l.split('|').last,
      ];
      expect(titles, hasLength(4));
      for (final title in titles) {
        final set = readingSets(level)
            .singleWhere((s) => s.first.text.startsWith('$title\n'));
        for (final q in set) {
          expect({q.right, ...q.wrong}, hasLength(4), reason: q.text);
          for (final words in markedEvidence[q.text] ?? const <String>[]) {
            expect(q.text, contains(words));
          }
          if (markedEvidence.containsKey(q.text)) {
            expect(evidenceIn(q.text), isNotNull, reason: q.text);
          }
        }
      }
    }
  });

  test('every skill can be replayed three times without a repeat', () {
    for (final skill in SkillDatabase.getAllSkills()) {
      for (var level = 1; level <= maxLevel; level++) {
        final seen = SeenQuestions();
        final met = <String>{};
        for (var play = 0; play < 3; play++) {
          final quest = drawQuestions(
            skill.id,
            levelOf: (_) => level,
            seen: seen,
            random: Random(play),
          );
          expect(quest, hasLength(10), reason: '${skill.id} at $level');
          for (final q in quest) {
            expect(q.options[q.correct], isNotEmpty);
            expect(met.add(q.id), isTrue,
                reason: '${skill.id} at $level repeats ${q.question}');
          }
        }
      }
    }
  });

  test('ages start at the right NAPLAN year', () {
    expect([5, 7, 8].map((a) => yearOf(startLevelFor(a))), [3, 3, 3]);
    expect([9, 10].map((a) => yearOf(startLevelFor(a))), [5, 5]);
    expect([11, 12].map((a) => yearOf(startLevelFor(a))), [7, 7]);
    expect([13, 15].map((a) => yearOf(startLevelFor(a))), [9, 9]);
  });

  test('single questions never carry a long text', () {
    for (final skill in SkillDatabase.getAllSkills()) {
      final q = drawQuestions(skill.id,
              levelOf: (_) => 4, count: 1, singles: true, random: Random(1))
          .single;
      expect(q.question.length, lessThan(300), reason: skill.id);
    }
  });
}
