import 'dart:async';

import 'package:brightbound_adventures/core/data/zone_boss_data.dart';
import 'package:brightbound_adventures/core/data/zone_guardian_data.dart';
import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/features/world3d/world3d_frame.dart';
import 'package:brightbound_adventures/features/world3d/world_boss.dart';
import 'package:brightbound_adventures/features/world3d/world_finds.dart';
import 'package:brightbound_adventures/features/world3d/world_quest.dart';
import 'package:brightbound_adventures/features/world3d/world_question.dart';
import 'package:brightbound_adventures/ui/components/session_completion.dart';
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
  WorldQuest? _quest;
  WorldBoss? _boss;
  bool _paying = false;
  World3DSend? _send;

  /// "?" blocks refill each day, so the stored list starts with its date.
  static String get _today => DateTime.now().toIso8601String().split('T').first;

  @override
  void initState() {
    super.initState();
    _watchdog = Timer(const Duration(seconds: 25), () {
      widget.onExit(chosen: false);
    });
  }

  /// Mastering a skill can open an island while the hero is standing there.
  @override
  void didUpdateWidget(World3DView old) {
    super.didUpdateWidget(old);
    if (old.totalStars != widget.totalStars) {
      _send?.call('progress', _progress());
    }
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
    _send = reply;
    switch (type) {
      case 'ready':
        final done = await _solvedToday();
        final beaten = await BossBattleScreen.beaten();
        final shards = await crystalShards();
        if (!mounted) return;
        reply('init', _initData(done, beaten, shards));
        if (_quest?.done ?? false) await _finishQuest(reply);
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
        _boss = WorldBoss(zone.first.id,
            level: context.read<AvatarProvider>().avatar?.level ?? 1);
        reply('fight', {..._boss!.toMessage(), 'step': 'meet'});
      case 'bossLeave':
        _boss = null;
      case 'bossAsk':
        final q = _boss?.ask(context.read<AdaptiveDifficultyService>());
        if (q == null) return;
        reply('bossQuestion', {
          'q': {'question': q.question, 'options': q.options},
        });
      case 'bossAnswer':
        final q = _boss?.question;
        final choice = data['choice'];
        if (q == null || choice is! num) return;
        final right = _boss!.answer(choice.toInt())!;
        unawaited(context
            .read<AdaptiveDifficultyService>()
            .recordAnswer(skillId: '', subject: q.subject, wasCorrect: right));
        await _sendFight(reply, {
          'step': 'answer',
          'right': right,
          'says': [
            if (!right) 'The answer is ${q.options[q.correct]}.',
            q.explanation,
          ].join(' ').trim(),
        });
      case 'bossPower':
        final fight = _boss?.fight;
        if (fight == null || !fight.powerReady) return;
        final heal = data['use'] == 'heal' && fight.canHeal;
        heal ? fight.useHeal() : fight.useMegaHit();
        await _sendFight(
            reply, {'step': 'power', 'use': heal ? 'heal' : 'mega'});
      case 'quest':
        final zone = widget.zones.where((z) => z.id == data['zone']);
        if (zone.isEmpty || widget.totalStars < zone.first.requiredStars) {
          return;
        }
        _quest = WorldQuest.start(
          zone.first,
          skills: context
              .read<SkillProvider>()
              .getZoneSkills(zone.first.skillZoneId),
          levels: context.read<AdaptiveDifficultyService>(),
          recentSessions: context
              .read<QuestSessionHistoryService>()
              .recentSessions(limit: 40),
          dueSkillIds:
              context.read<SpacedRepetitionService>().dueSkillIds.toSet(),
        );
        reply('quest', {'quest': _quest?.toMessage()});
      case 'claim':
        await _finishQuest(reply);
      case 'ask':
        final BankQuestion q;
        if (_letterOf(data) != null) {
          final next = _quest?.current;
          if (next == null) return reply('question', {'q': null});
          q = next;
          _askedSubject = null;
        } else {
          q = pickWorldQuestion(
              '${data['zone']}', context.read<AdaptiveDifficultyService>());
          _askedSubject = q.subject;
        }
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
        if (_letterOf(data) != null) {
          // The quest's score moves the level once, when it is finished.
          _quest?.answer(right: data['right'] == true);
          if (data['hint'] == true) _quest?.hintsUsed++;
          return;
        }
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
        if (_letterOf(data) case final letter?) {
          if ((_quest?.collect(letter) ?? false) && _quest!.done) {
            await _finishQuest(reply);
          }
          return;
        }
        final shop = context.read<ShopService>();
        final avatars = context.read<AvatarProvider>();
        final block = '${data['block']}';
        final done = await _solvedToday();
        if (done.contains(block)) return;
        final prefs = await SharedPreferences.getInstance();
        // Saved before paying, so a reload can never pay twice.
        await prefs.setStringList(_solvedKey, [_today, ...done, block]);
        final stars = starsForFind(block);
        if (stars > 0) await shop.addStars(stars);
        await avatars.addExperience(5);
    }
  }

  /// The fight after one step. A win is saved and paid before it is shown.
  Future<void> _sendFight(World3DSend reply, Map<String, Object?> step) async {
    final boss = _boss!;
    String? prize;
    if (boss.fight.won && !boss.paid) {
      boss.paid = true;
      prize = await BossBattleScreen.claimWin(context, boss.zoneId);
    }
    if (!mounted) return;
    reply('fight', {
      ...boss.toMessage(),
      ...step,
      'prize': prize,
      'purse': context.read<ShopService>().starBalance,
    });
  }

  /// Which quest letter a block id such as 'letter-2' means.
  static int? _letterOf(Map<String, Object?> data) {
    final block = '${data['block']}';
    return block.startsWith('letter-')
        ? int.tryParse(block.substring(7))
        : null;
  }

  /// Pays a finished quest through the same path as every other quest. It is
  /// kept until paid, so the child can try again if saving fails.
  Future<void> _finishQuest(World3DSend reply) async {
    final quest = _quest;
    if (quest == null || !quest.done || _paying) return;
    _paying = true;
    final guardian = guardianForZone(quest.zone.id)!;
    try {
      final result = await completeSession(
        context,
        sessionId: quest.sessionId,
        skillId: quest.skill.id,
        skillName: quest.skill.name,
        accuracy: quest.accuracy,
        correctAnswers: quest.correct,
        totalQuestions: quest.questions.length,
        hintsUsed: quest.hintsUsed,
        accent: quest.zone.color,
        zoneId: quest.zone.skillZoneId,
        zoneName: quest.zone.name,
        history: quest.summary(context
            .read<AdaptiveDifficultyService>()
            .getDifficultyForSkill(quest.skill.id)),
      );
      _quest = null;
      final crystal = await lightShard(quest.zone.id);
      if (!mounted) return;
      context
          .read<DailyChallengeService>()
          .recordCorrect(quest.skill.id, quest.correct);
      final reward = result.reward;
      reply('reward', {
        'zone': quest.zone.id,
        'title': '${guardian.name} is so proud!',
        'says': quest.accuracy >= 0.6
            ? guardian.skillCompleteMessage(quest.correct)
            : 'Those were tricky, and you kept going until every letter was '
                'home. That is how we learn!',
        'right': quest.correct,
        'total': quest.questions.length,
        'xp': reward.xpAwarded,
        'stars': reward.starsAwarded,
        'level': reward.leveledUp ? reward.newLevel : null,
        'unlocks': result.unlockNames,
        'purse': result.starBalance,
        'crystal': crystal,
      });
      reply('progress', _progress());
    } catch (e) {
      debugPrint('Quest reward failed: $e');
      reply('reward', {'zone': quest.zone.id, 'failed': true});
    } finally {
      _paying = false;
    }
  }

  Map<String, Object?> _progress() {
    final skills = context.read<SkillProvider>();
    return {
      'stars': widget.totalStars,
      'zones': [
        for (final zone in widget.zones)
          {
            'id': zone.id,
            'unlocked': widget.totalStars >= zone.requiredStars,
            'mastered': skills.getZoneStats(zone.skillZoneId).masteredSkills,
          },
      ],
    };
  }

  Map<String, Object?> _initData(
      List<String> done, List<String> beaten, List<String> shards) {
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
      'quest': _quest?.toMessage(),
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
            'crystal': shards.where((id) => id == zone.id).length,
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
                'quests': WorldQuest.words.containsKey(zone.id),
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
