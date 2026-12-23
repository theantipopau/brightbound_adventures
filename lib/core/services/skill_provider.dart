import 'package:flutter/material.dart';
import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/models/skill_database.dart';
import 'package:brightbound_adventures/core/services/local_storage_service.dart';
import 'package:brightbound_adventures/core/services/learning_engine.dart';

class SkillProvider extends ChangeNotifier {
  final LocalStorageService _storageService;

  final Map<String, Skill> _skills = {};
  bool _isInitialized = false;
  bool _isInitializing = false;

  SkillProvider(this._storageService);

  bool get isInitialized => _isInitialized;
  bool get isInitializing => _isInitializing;

  Map<String, Skill> get skills => _skills;

  static String normalizeZoneId(String zoneId) {
    return zoneId
        .trim()
        .toLowerCase()
        .replaceAll(RegExp(r'^[^\w]+'), '')
        .replaceAll(RegExp(r'[\s-]+'), '_');
  }

  /// Initialize skills from storage or create new ones
  ///
  /// This is now lazy-loaded on first zone entry to avoid blocking app startup.
  /// Multiple calls are safe—will only initialize once.
  Future<void> initializeSkills() async {
    // Already initialized or currently initializing - skip
    if (_isInitialized || _isInitializing) return;

    _isInitializing = true;
    notifyListeners();

    var saved = const <String, Skill>{};
    try {
      saved = {for (final s in await _storageService.getAllSkills()) s.id: s};
    } catch (e) {
      // Nothing is written back here, so an unreadable save is not replaced.
      debugPrint('Error loading skills: $e');
    }
    // Progress is the child's; names, descriptions and order are ours, so
    // saves from older versions pick up new wording and new skills.
    for (final skill in SkillDatabase.getAllSkills()) {
      _skills[skill.id] = saved[skill.id]?.copyWith(
            name: skill.name,
            description: skill.description,
          ) ??
          skill;
    }
    _isInitialized = true;
    _isInitializing = false;
    notifyListeners();
  }

  /// Skills for a zone, in curriculum order
  List<Skill> getZoneSkills(String zoneId) {
    final normalizedZoneId = normalizeZoneId(zoneId);
    return [
      for (final skill in SkillDatabase.getZoneSkills(normalizedZoneId))
        if (_skills[skill.id] case final mine?) mine,
    ];
  }

  /// Get all skills for a strand
  List<Skill> getSkillsByStrand(String strand) {
    return _skills.values.where((skill) => skill.strand == strand).toList();
  }

  /// Get NAPLAN high-risk skills
  List<Skill> getNaplanHighRiskSkills() {
    return _skills.values.where((skill) => skill.naplanArea != null).toList();
  }

  /// Get single skill by ID
  Skill? getSkill(String skillId) {
    return _skills[skillId];
  }

  /// Update skill progress after practice session
  Future<void> updateSkillProgress({
    required String skillId,
    required double sessionAccuracy,
    required int sessionHints,
  }) async {
    final skill = _skills[skillId];
    if (skill == null) return;

    final updated = ProgressionEngine.updateSkillProgress(
      skill: skill,
      sessionAccuracy: sessionAccuracy,
      sessionHints: sessionHints,
    );

    _skills[skillId] = updated;
    await _storageService.saveSkill(updated);
    notifyListeners();
  }

  /// Get skills available for practice (not mastered)
  List<Skill> getAvailableSkills() {
    return ProgressionEngine.getAvailableSkills(_skills.values.toList());
  }

  /// Get recommended next skill to practice
  Skill? getNextSkillToPractice() {
    final available = getAvailableSkills();
    return ProgressionEngine.selectNextSkill(available);
  }

  /// Stars for quests, bosses and the reef. Counted by `countWorldStars`.
  int get worldStars => _worldStars;
  int _worldStars = 0;
  set worldStars(int count) {
    if (count == _worldStars) return;
    _worldStars = count;
    notifyListeners();
  }

  /// Get skill progression stats
  SkillProgressionStats getProgressionStats() {
    final allSkills = _skills.values.toList();

    return SkillProgressionStats(
      totalSkills: allSkills.length,
      notStarted: allSkills.where((s) => s.attempts == 0).length,
      introduced: allSkills
          .where((s) => s.state == SkillState.introduced && s.attempts > 0)
          .length,
      practising:
          allSkills.where((s) => s.state == SkillState.practising).length,
      mastered: allSkills.where((s) => s.state == SkillState.mastered).length,
      averageAccuracy: allSkills.isNotEmpty
          ? allSkills.map((s) => s.accuracy).reduce((a, b) => a + b) /
              allSkills.length
          : 0.0,
    );
  }

  /// Get zone-specific stats
  ZoneStats getZoneStats(String zoneId) {
    final normalizedZoneId = normalizeZoneId(zoneId);
    final zoneSkills = getZoneSkills(normalizedZoneId);

    return ZoneStats(
      zoneId: normalizedZoneId,
      totalSkills: zoneSkills.length,
      masteredSkills:
          zoneSkills.where((s) => s.state == SkillState.mastered).length,
      averageAccuracy: zoneSkills.isNotEmpty
          ? zoneSkills.map((s) => s.accuracy).reduce((a, b) => a + b) /
              zoneSkills.length
          : 0.0,
      nextSkill: ProgressionEngine.selectNextSkill(
        ProgressionEngine.getAvailableSkills(zoneSkills),
      ),
    );
  }
}

/// Statistics about overall skill progression
class SkillProgressionStats {
  final int totalSkills;
  final int notStarted;
  final int introduced;
  final int practising;
  final int mastered;
  final double averageAccuracy;

  SkillProgressionStats({
    required this.totalSkills,
    required this.notStarted,
    required this.introduced,
    required this.practising,
    required this.mastered,
    required this.averageAccuracy,
  });

  double get masteryPercentage =>
      totalSkills > 0 ? (mastered / totalSkills) * 100 : 0.0;
}

/// Statistics for a specific zone
class ZoneStats {
  final String zoneId;
  final int totalSkills;
  final int masteredSkills;
  final double averageAccuracy;
  final Skill? nextSkill;

  ZoneStats({
    required this.zoneId,
    required this.totalSkills,
    required this.masteredSkills,
    required this.averageAccuracy,
    this.nextSkill,
  });

  double get completionPercentage =>
      totalSkills > 0 ? (masteredSkills / totalSkills) * 100 : 0.0;
}
