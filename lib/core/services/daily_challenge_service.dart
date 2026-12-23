import 'package:flutter/foundation.dart';
import 'package:brightbound_adventures/core/models/daily_challenge.dart';
import 'package:brightbound_adventures/core/services/local_storage_service.dart';

/// Three small goals a day, counted from the right answers in quests.
class DailyChallengeService extends ChangeNotifier {
  DailyChallengeService(this._storage);

  final LocalStorageService _storage;
  List<DailyChallenge> _todaysChallenges = [];

  List<DailyChallenge> get todaysChallenges => _todaysChallenges;

  int get todaysCompletionCount =>
      _todaysChallenges.where((c) => c.isCompleted).length;

  String get _today {
    final now = DateTime.now();
    return '${now.year}-${now.month}-${now.day}';
  }

  Future<void> initialize() async {
    try {
      _todaysChallenges = _storage.getDailyChallenges(_today);
      if (_todaysChallenges.isEmpty) {
        _todaysChallenges =
            DailyChallengeGenerator.generateDailyChallenges(DateTime.now());
        await _storage.saveDailyChallenges(_today, _todaysChallenges);
      }
      notifyListeners();
    } catch (e) {
      debugPrint('Error loading daily challenges: $e');
    }
  }

  /// Counts [correct] answers from a finished quest towards today's challenge
  /// for [skillId], if there is one.
  Future<void> recordCorrect(String skillId, int correct) async {
    final i = _todaysChallenges.indexWhere((c) => c.skillId == skillId);
    if (i < 0 || correct <= 0) return;
    final c = _todaysChallenges[i];
    final done = c.currentProgress + correct;
    _todaysChallenges[i] =
        c.copyWith(currentProgress: done, isCompleted: done >= c.targetScore);
    notifyListeners();
    try {
      await _storage.saveDailyChallenges(_today, _todaysChallenges);
    } catch (e) {
      debugPrint('Error saving daily challenges: $e');
    }
  }
}
