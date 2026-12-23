import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/core/data/zone_boss_data.dart';
import 'package:brightbound_adventures/core/data/zone_guardian_data.dart';
import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/features/literacy/screens/skill_practice_screen.dart';
import 'package:brightbound_adventures/features/logic/screens/logic_practice_screen.dart';
import 'package:brightbound_adventures/features/motor/screens/motor_practice_screen.dart';
import 'package:brightbound_adventures/features/numeracy/screens/numeracy_practice_screen.dart';
import 'package:brightbound_adventures/features/science/screens/science_practice_screen.dart';
import 'package:brightbound_adventures/features/storytelling/screens/story_practice_screen.dart';
import 'package:brightbound_adventures/features/world_map/services/recommendation_service.dart';
import 'package:brightbound_adventures/ui/components/pressable.dart';
import 'package:brightbound_adventures/ui/screens/boss_battle_screen.dart';
import 'package:brightbound_adventures/ui/themes/index.dart';
import 'package:brightbound_adventures/ui/widgets/hero_sprite.dart';
import 'package:brightbound_adventures/ui/widgets/index.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

/// An island's training place: every skill it teaches, all open. Quests pick
/// the next skill for the child; here the child picks.
class ZoneDetailScreen extends StatefulWidget {
  const ZoneDetailScreen({super.key, required this.zone});

  final ZoneData zone;

  @override
  State<ZoneDetailScreen> createState() => _ZoneDetailScreenState();
}

class _ZoneDetailScreenState extends State<ZoneDetailScreen> {
  ZoneData get _zone => widget.zone;
  String? _musicBefore;
  WorldTokens get _world => WorldTokens.fromZoneId(_zone.id);

  @override
  void initState() {
    super.initState();
    Future.microtask(() {
      if (mounted) context.read<SkillProvider>().initializeSkills();
    });
    _musicBefore = AudioManager().currentMusic;
    AudioManager().playZoneMusic(_zone.skillZoneId);
  }

  @override
  void dispose() {
    final before = _musicBefore;
    before == null
        ? AudioManager().stopMusic()
        : AudioManager().playMusic(before);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<SkillProvider>();
    final ink = InkTokens.on(_world.primaryColor);
    return Scaffold(
      appBar: AppBar(
        backgroundColor: _world.primaryColor,
        foregroundColor: ink,
        elevation: 0,
        scrolledUnderElevation: 0,
        leading: IconButton(
          tooltip: 'Back',
          icon: const Icon(Icons.arrow_back),
          onPressed: () => Navigator.pop(context),
        ),
        title: Text(_zone.name),
        centerTitle: true,
      ),
      body: provider.isInitialized
          ? _page(provider.getZoneSkills(_zone.skillZoneId))
          : const BrightBoundLoading(message: 'Loading skills...'),
    );
  }

  Widget _page(List<Skill> skills) {
    final next = const RecommendationService().recommend(
      zoneId: _zone.skillZoneId,
      zoneName: _zone.name,
      zoneSkills: skills,
      recentSessions:
          context.watch<QuestSessionHistoryService>().recentSessions(limit: 40),
      dueSkillIds: context.watch<SpacedRepetitionService>().dueSkillIds.toSet(),
    );
    final nextSkill = skills.where((s) => s.id == next.skillId).firstOrNull;
    final boss = bossForZone(_zone.id);
    final colors = context.semanticColors;

    return SingleChildScrollView(
      child: Column(
        children: [
          _header(),
          Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1100),
              child: Padding(
                padding: const EdgeInsets.fromLTRB(16, 20, 16, 32),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    _columns(minWidth: 380, max: 2, [
                      if (nextSkill != null)
                        _Tile(
                          accent: _world.primaryColor,
                          strong: true,
                          label: 'Next for you: ${nextSkill.name}. '
                              '${next.childReason}',
                          title: nextSkill.name,
                          above: 'Next for you',
                          body: next.childReason,
                          onPressed: () => _practise(nextSkill),
                        ),
                      _Tile(
                        accent: _world.primaryColor,
                        label: 'Boss battle: ${boss.name}. '
                            'First win each day: ${money(boss.prize)} to spend',
                        above: 'Boss battle',
                        title: boss.name,
                        body: 'First win each day: '
                            '${money(boss.prize)} to spend',
                        leading: HeroSprite(
                          character: boss.model,
                          accessoryId: boss.accessoryId,
                          size: 72,
                        ),
                        onPressed: () =>
                            _open(BossBattleScreen(zoneId: _zone.skillZoneId)),
                      ),
                    ]),
                    const SizedBox(height: 28),
                    Semantics(
                      header: true,
                      child: Text(
                        'Practise any skill',
                        style: Theme.of(context)
                            .textTheme
                            .titleLarge
                            ?.copyWith(color: colors.textPrimary),
                      ),
                    ),
                    const SizedBox(height: 12),
                    _columns(minWidth: 300, max: 3, [
                      for (final skill in skills) _skillTile(skill),
                    ]),
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _header() {
    final ink = InkTokens.on(_world.primaryColor);
    final guardian = guardianForZone(_zone.id)!;
    final (model, wears) = guardianModels[_zone.id]!;
    return LayoutBuilder(
      builder: (context, box) {
        final wide = box.maxWidth >= 600;
        return Container(
          width: double.infinity,
          padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
          decoration: BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topCenter,
              end: Alignment.bottomCenter,
              colors: [
                _world.primaryColor,
                InkTokens.lerpWithinInkFloor(
                  _world.primaryColor,
                  _world.secondaryColor,
                ),
              ],
            ),
            borderRadius:
                const BorderRadius.vertical(bottom: Radius.circular(28)),
          ),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              if (wide)
                Image.asset(
                  'assets/images/zones/${_zone.id}/island.webp',
                  width: 190,
                  height: 190,
                  excludeFromSemantics: true,
                ),
              HeroSprite(
                character: model,
                accessoryId: _wearableId(wears),
                size: wide ? 132 : 96,
              ),
              const SizedBox(width: 12),
              Flexible(
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 420),
                  child: Text(
                    '${guardian.name} says: Welcome to my training place! '
                    'Every skill is open, so pick any one you like.',
                    style: Theme.of(context)
                        .textTheme
                        .bodyLarge
                        ?.copyWith(color: ink, fontWeight: FontWeight.w600),
                  ),
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  /// [HeroSprite] takes shop ids; the guardians are listed by wearable.
  String _wearableId(String wears) => HeroSprite.wearables.entries
      .firstWhere((e) => e.value == wears, orElse: () => const MapEntry('', ''))
      .key;

  Widget _skillTile(Skill skill) {
    final (stars, label) = switch (skill.state) {
      _ when skill.attempts == 0 => (0, 'New'),
      SkillState.introduced => (1, 'Started'),
      SkillState.practising => (2, 'Getting strong'),
      SkillState.mastered => (3, 'Mastered'),
    };
    final colors = context.semanticColors;
    return _Tile(
      accent: _world.primaryColor,
      label: '${skill.name}. ${skill.description}. $label',
      title: skill.name,
      body: skill.description,
      below: Wrap(
        crossAxisAlignment: WrapCrossAlignment.center,
        children: [
          for (var i = 0; i < 3; i++)
            Icon(
              i < stars ? Icons.star_rounded : Icons.star_outline_rounded,
              size: 24,
              color: i < stars ? colors.warning : colors.textSecondary,
            ),
          const SizedBox(width: 6),
          Text(
            label,
            style: Theme.of(context).textTheme.labelLarge?.copyWith(
                  color: colors.textSecondary,
                ),
          ),
        ],
      ),
      onPressed: () => _practise(skill),
    );
  }

  /// Equal columns whose rows share a height, so long text never clips.
  Widget _columns(
    List<Widget> tiles, {
    required double minWidth,
    required int max,
  }) {
    return LayoutBuilder(
      builder: (context, box) {
        final count = (box.maxWidth / minWidth).floor().clamp(1, max);
        return Column(
          children: [
            for (var i = 0; i < tiles.length; i += count)
              Padding(
                padding: EdgeInsets.only(top: i == 0 ? 0 : 14),
                child: IntrinsicHeight(
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      for (var j = i; j < i + count; j++) ...[
                        if (j > i) const SizedBox(width: 14),
                        Expanded(
                          child: j < tiles.length ? tiles[j] : const SizedBox(),
                        ),
                      ],
                    ],
                  ),
                ),
              ),
          ],
        );
      },
    );
  }

  void _open(Widget screen) => Navigator.push(
        context,
        ZoneEntryRoute(context: context, builder: (_) => screen),
      );

  void _practise(Skill skill) {
    final id = _zone.skillZoneId;
    final name = '${_zone.emoji} ${_zone.name}';
    _open(switch (id) {
      'number_nebula' || 'math_facts' => NumeracyPracticeScreen(
          skill: skill,
          themeColor: _world.primaryColor,
          zoneId: id,
          zoneName: name,
        ),
      'story_springs' => StoryPracticeScreen(
          skillId: skill.id,
          skillName: skill.name,
          zoneId: id,
          zoneName: name,
        ),
      'puzzle_peaks' => LogicPracticeScreen(
          skillId: skill.id,
          skillName: skill.name,
          zoneId: id,
          zoneName: name,
        ),
      'adventure_arena' => MotorPracticeScreen(
          skillId: skill.id,
          skillName: skill.name,
          zoneId: id,
          zoneName: name,
        ),
      'science_explorers' => SciencePracticeScreen(
          skillId: skill.id,
          skillName: skill.name,
          zoneId: id,
          zoneName: name,
        ),
      // Word Woods and Creative Corner both use the literacy-style quiz shell.
      _ => SkillPracticeScreen(
          skill: skill,
          themeColor: _world.primaryColor,
          zoneId: id,
          zoneName: name,
        ),
    });
  }
}

/// A chunky, outlined button with a title and a play mark, like the panels in
/// the 3D world.
class _Tile extends StatelessWidget {
  const _Tile({
    required this.accent,
    required this.label,
    required this.title,
    required this.body,
    required this.onPressed,
    this.above,
    this.leading,
    this.below,
    this.strong = false,
  });

  final Color accent;

  /// What a screen reader says for the whole tile.
  final String label;
  final String title;
  final String body;
  final VoidCallback onPressed;
  final String? above;
  final Widget? leading;
  final Widget? below;

  /// Filled with the island's colour: the one thing to press first.
  final bool strong;

  @override
  Widget build(BuildContext context) {
    final colors = context.semanticColors;
    final text = Theme.of(context).textTheme;
    final surface = strong ? accent : Theme.of(context).colorScheme.surface;
    final ink = strong ? InkTokens.on(accent) : colors.textPrimary;
    final quiet = strong ? ink : colors.textSecondary;
    final edge = Color.lerp(accent, colors.textPrimary, 0.35)!;

    return Pressable(
      semanticLabel: label,
      onPressed: onPressed,
      builder: (context, state, _) => Transform.scale(
        scale: state.scale,
        child: Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: surface,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(
              color: state.isFocused ? colors.info : edge,
              width: state.isFocused || state.isHovered ? 4 : 2.5,
              strokeAlign: BorderSide.strokeAlignOutside,
            ),
            boxShadow: [
              BoxShadow(
                color: edge,
                spreadRadius: 2.5,
                offset: Offset(0, state.isPressed ? 1 : 5),
              ),
            ],
          ),
          child: ExcludeSemantics(
            child: Row(
              children: [
                if (leading != null) ...[leading!, const SizedBox(width: 12)],
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      if (above != null)
                        Text(
                          above!,
                          style: text.labelLarge?.copyWith(color: quiet),
                        ),
                      Text(
                        title,
                        style: text.titleMedium?.copyWith(
                          color: ink,
                          fontSize: strong ? 24 : 18,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        body,
                        style: text.bodyMedium?.copyWith(color: quiet),
                      ),
                      if (below != null) ...[
                        const SizedBox(height: 8),
                        below!,
                      ],
                    ],
                  ),
                ),
                const SizedBox(width: 12),
                Container(
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: colors.reward,
                    shape: BoxShape.circle,
                    border: Border.all(color: edge, width: 2.5),
                  ),
                  child: Icon(
                    Icons.play_arrow_rounded,
                    size: strong ? 34 : 24,
                    color: colors.onReward,
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
