import 'dart:async';

import 'package:brightbound_adventures/core/data/zone_boss_data.dart';
import 'package:brightbound_adventures/core/data/zone_guardian_data.dart';
import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/features/world3d/world3d_frame.dart';
import 'package:brightbound_adventures/features/world3d/world_question.dart';
import 'package:brightbound_adventures/ui/screens/boss_battle_screen.dart';
import 'package:brightbound_adventures/ui/widgets/hero_sprite.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Which hero model stands in for each zone's guardian.
const _guardianModels = {
  'word-woods': ('owl', 'glasses'),
  'number-nebula': ('rabbit', 'star'),
  'math-facts': ('quokka', 'headphones'),
  'story-springs': ('turtle', 'explorer_hat'),
  'science-explorers': ('platypus', 'glasses'),
  'creative-corner': ('koala', 'bow'),
  'puzzle-peaks': ('bear', 'explorer_hat'),
  'adventure-arena': ('tiger', 'crown'),
};

/// The walkable 3D overworld (web only). Flutter keeps every rule and every
/// saved value; the frame only draws, moves the hero and reports events.
class World3DView extends StatefulWidget {
  const World3DView({
    super.key,
    required this.zones,
    required this.totalStars,
    required this.startZoneId,
    required this.onZoneReached,
    required this.onExit,
  });

  final List<ZoneData> zones;
  final int totalStars;
  final String startZoneId;
  final ValueChanged<String> onZoneReached;

  /// Back to the illustrated map: `chosen` by the player, or because 3D
  /// cannot run right now.
  final void Function({required bool chosen}) onExit;

  @override
  State<World3DView> createState() => _World3DViewState();
}

class _World3DViewState extends State<World3DView> {
  static const _solvedKey = 'world3d_solved_blocks';
  Timer? _watchdog;
  String? _askedSubject;

  /// "?" blocks refill each day, so the stored list starts with its date.
  static String get _today => DateTime.now().toIso8601String().split('T').first;

  @override
  void initState() {
    super.initState();
    _watchdog = Timer(const Duration(seconds: 25), () {
      widget.onExit(chosen: false);
    });
  }

  @override
  void dispose() {
    _watchdog?.cancel();
    super.dispose();
  }

  Future<List<String>> _solvedToday() async {
    final prefs = await SharedPreferences.getInstance();
    final saved = prefs.getStringList(_solvedKey) ?? const [];
    return saved.firstOrNull == _today ? saved.sublist(1) : [];
  }

  Future<void> _onMessage(
      String type, Map<String, Object?> data, World3DSend reply) async {
    if (!mounted) return;
    switch (type) {
      case 'ready':
        final done = await _solvedToday();
        final beaten = await BossBattleScreen.beaten();
        if (mounted) reply('init', _initData(done, beaten));
      case 'playing':
        _watchdog?.cancel();
      case 'failed':
        debugPrint('3D world unavailable: ${data['why']}');
        widget.onExit(chosen: false);
      case 'map':
        widget.onExit(chosen: true);
      case 'shop':
        Navigator.pushNamed(context, '/shop');
      case 'at':
        widget.onZoneReached('${data['zone']}');
      case 'enter':
        final zone = widget.zones.where((z) => z.id == data['zone']);
        if (zone.isNotEmpty && widget.totalStars >= zone.first.requiredStars) {
          widget.onZoneReached(zone.first.id);
          Navigator.pushNamed(context, '/${zone.first.id}');
        }
      case 'boss':
        final zone = widget.zones.where((z) => z.id == data['zone']);
        if (zone.isEmpty || widget.totalStars < zone.first.requiredStars) {
          return;
        }
        await Navigator.push(
          context,
          MaterialPageRoute<void>(
            builder: (_) => BossBattleScreen(zoneId: zone.first.id),
          ),
        );
        // A beaten boss steps out of the shadow as soon as the hero is back.
        final beaten = await BossBattleScreen.beaten();
        if (mounted) {
          reply('back', {
            'beaten': beaten,
            'purse': context.read<ShopService>().starBalance,
          });
        }
      case 'ask':
        final q = pickWorldQuestion(
            '${data['zone']}', context.read<AdaptiveDifficultyService>());
        _askedSubject = q.subject;
        reply('question', {
          'q': {
            'question': q.question,
            'options': q.options,
            'correct': q.correct,
            'hint': q.hint,
            'explanation': q.explanation,
          },
        });
      case 'answered':
        // Only the first try says whether the child knew it.
        final subject = _askedSubject;
        _askedSubject = null;
        if (subject == null) return;
        await context.read<AdaptiveDifficultyService>().recordAnswer(
              skillId: '',
              subject: subject,
              wasCorrect: data['right'] == true,
            );
      case 'solved':
        final shop = context.read<ShopService>();
        final avatars = context.read<AvatarProvider>();
        final block = '${data['block']}';
        final done = await _solvedToday();
        if (done.contains(block)) return;
        final prefs = await SharedPreferences.getInstance();
        // Saved before paying, so a reload can never pay twice.
        await prefs.setStringList(_solvedKey, [_today, ...done, block]);
        await shop.addStars(1);
        await avatars.addExperience(5);
    }
  }

  Map<String, Object?> _initData(List<String> done, List<String> beaten) {
    final avatar = context.read<AvatarProvider>().avatar!;
    final skills = context.read<SkillProvider>();
    final shop = context.read<ShopService>();
    final outfit = CosmeticsLibrary.defaultOutfits.firstWhere(
      (o) => o.id == avatar.outfitId,
      orElse: () => CosmeticsLibrary.defaultOutfits.first,
    );
    final hero = avatar.baseCharacter.toLowerCase();
    return {
      'hero': CompanionCatalog.ids.contains(hero) ? hero : 'bear',
      'skin': avatar.skinColor,
      'outfit': outfit.color,
      'accessory': HeroSprite.wearables[avatar.accessoryId],
      'sky': shop.equippedIn(ShopCategory.backgrounds),
      'trail': shop.equippedIn(ShopCategory.effects),
      'stars': widget.totalStars,
      'purse': shop.starBalance,
      'at': widget.startZoneId,
      'done': done,
      'sound': context.read<AudioManager>().isSfxEnabled,
      'reduceMotion': MediaQuery.of(context).disableAnimations,
      'zones': [
        for (final zone in widget.zones)
          {
            'id': zone.id,
            'name': zone.name,
            'color':
                '#${(zone.color.toARGB32() & 0xFFFFFF).toRadixString(16).padLeft(6, '0')}',
            'unlocked': widget.totalStars >= zone.requiredStars,
            'required': zone.requiredStars,
            'mastered': skills.getZoneStats(zone.skillZoneId).masteredSkills,
            'total': skills.getZoneStats(zone.skillZoneId).totalSkills,
            'boss': {
              'name': bossForZone(zone.id).name,
              'model': bossForZone(zone.id).model,
              'wears': HeroSprite.wearables[bossForZone(zone.id).accessoryId],
              'beaten': beaten.contains(zone.id),
            },
            if (guardianForZone(zone.id) case final guardian?)
              'guardian': {
                'name': guardian.name,
                'title': guardian.title,
                'says': guardian.questHook,
                'model': _guardianModels[zone.id]!.$1,
                'wears': _guardianModels[zone.id]!.$2,
              },
          },
      ],
    };
  }

  @override
  Widget build(BuildContext context) => World3DFrame(onMessage: _onMessage);
}
