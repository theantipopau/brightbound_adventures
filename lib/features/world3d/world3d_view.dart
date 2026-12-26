import 'dart:async';
import 'dart:math' show Random, min;

import 'package:brightbound_adventures/core/data/zone_boss_data.dart';
import 'package:brightbound_adventures/core/data/zone_guardian_data.dart';
import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/core/models/skill_database.dart';
import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/features/shop/wardrobe.dart';
import 'package:brightbound_adventures/features/world_map/models/world_map_view_model.dart';
import 'package:brightbound_adventures/features/world3d/world3d_frame.dart';
import 'package:brightbound_adventures/features/world3d/trail_quest.dart';
import 'package:brightbound_adventures/features/world3d/world_boss.dart';
import 'package:brightbound_adventures/features/world3d/world_finds.dart';
import 'package:brightbound_adventures/features/world3d/world_friends.dart';
import 'package:brightbound_adventures/features/world3d/world_games.dart';
import 'package:brightbound_adventures/features/world3d/world_garden.dart';
import 'package:brightbound_adventures/features/world3d/world_home.dart';
import 'package:brightbound_adventures/features/world3d/world_pals.dart';
import 'package:brightbound_adventures/features/world3d/world_powers.dart';
import 'package:brightbound_adventures/features/world3d/world_quest.dart';
import 'package:brightbound_adventures/features/world3d/world_places.dart';
import 'package:brightbound_adventures/features/world3d/world_stars.dart';
import 'package:brightbound_adventures/features/world3d/world_trip.dart';
import 'package:brightbound_adventures/features/world3d/world_visitor.dart';
import 'package:brightbound_adventures/ui/widgets/player_picker.dart';
import 'package:brightbound_adventures/features/world3d/world_questions.dart'
    deferred as asking;
import 'package:brightbound_adventures/features/world3d/world_question.dart';
import 'package:brightbound_adventures/ui/components/session_completion.dart';
import 'package:brightbound_adventures/ui/screens/boss_battle_screen.dart';
import 'package:brightbound_adventures/ui/widgets/hero_sprite.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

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

  /// The opening plays once each time the game starts or the child changes.
  static int? _opened;
  Timer? _watchdog;
  String? _askedSubject;

  /// The skill missed before that this question goes back to, if any.
  String? _askedAgain;
  WorldQuest? _quest;
  TrailQuest? _trail;
  WorldBoss? _boss;
  bool _paying = false;

  /// Things found in this visit to a place, such as clams on the reef.
  final _found = <String>{};
  bool _playing = false;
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

  /// The questions come down once the world is up. False when they cannot.
  Future<bool> _questionsHere() async {
    try {
      await Future.wait([loadQuestions(), asking.loadLibrary()]);
      return true;
    } catch (e) {
      debugPrint('Questions did not download: $e');
      return false;
    }
  }

  Future<void> _onMessage(
      String type, Map<String, Object?> data, World3DSend reply) async {
    if (!mounted) return;
    _send = reply;
    if (const {'ask', 'quest', 'game', 'bossAsk'}.contains(type)) {
      final here = await _questionsHere();
      if (!mounted) return;
      if (!here) return reply('offline', {'type': type, 'data': data});
    }
    switch (type) {
      case 'ready':
        final done = await _solvedToday();
        final beaten = await BossBattleScreen.beaten();
        final shards = await crystalShards();
        final picks = await storyPicks();
        final left = await coinsLeft(_today);
        final clothes = await _wardrobe();
        final along = await friendAlong();
        final ranks = await bossRanks();
        final sizes = {for (final id in beaten) id: await friendSize(id)};
        final chosen = await powersMessage(_level);
        final things = await homeThings();
        final grown = await gardens(shards, DateTime.now());
        final (helped, today) = await visitorsHelped(_today);
        final bests = await gameBests();
        final friends = await palPoints();
        final met = await palsToday(_today);
        final rare = await rareFound();
        final places = {
          for (final id in placeAnimals.keys) id: await placeProgress(id),
        };
        final settings = await _settings();
        if (!mounted) return;
        reply('init', {
          ..._initData(done, beaten, shards, sizes, picks, ranks),
          'friend': beaten.contains(along) ? along : null,
          'shop': clothes,
          'powers': chosen,
          'gardens': grown,
          'games': bests,
          'rare': rare,
          for (final MapEntry(key: id, value: (:parts, :seen))
              in places.entries)
            id: {
              'parts': parts,
              'seen': seen,
              'boss': {
                'name': bossForZone(id).name,
                'beaten': beaten.contains(id),
                'rank': ranks[id] ?? 0,
              },
            },
          ...settings,
          'visitor': visitorMessage(helped, today),
          'pals': {'points': friends, 'today': met},
          'home': {for (final e in things.entries) '${e.key}': e.value},
          'coins': left,
          if (_opened != gameLoads.value)
            'title': widget.totalStars == 0 && shards.isEmpty ? 'new' : 'back',
          'name': context.read<AvatarProvider>().avatar!.name,
        });
        _opened = gameLoads.value;
        if (_quest?.done ?? false) await _finishQuest(reply);
        if (_trail?.done ?? false) await _finishTrail(reply);
      case 'playing':
        _watchdog?.cancel();
        if (!_playing) setState(() => _playing = true);
        if (!await _questionsHere() || !mounted) return;
        reply('settings', {
          'ideas': writingIdeas(
              context.read<AdaptiveDifficultyService>().levelOf('language')),
        });
      case 'failed':
        debugPrint('3D world unavailable: ${data['why']}');
        widget.onExit(chosen: false);
      case 'grownups':
        await Navigator.pushNamed(context, '/parent-dashboard');
        if (mounted) reply('settings', await _settings());
      case 'players':
        await pickPlayer(context);
      case 'remake':
        await Navigator.pushReplacementNamed(context, '/avatar-creator');
      case 'map':
        widget.onExit(chosen: true);
      case 'shop':
        reply('shop', {...await _wardrobe(), 'show': true});
      case 'buy':
        await _buy('${data['id']}', reply);
      case 'wear':
        await _wear('${data['id']}', data['on'] == true, reply);
      case 'me':
        final skills = context.read<SkillProvider>();
        final (helped, _) = await visitorsHelped(_today);
        if (!mounted) return;
        reply('me', {
          'postcards': [
            for (final v in postcards(helped))
              {'name': v.name, 'place': v.place, 'fact': v.fact},
          ],
          'level': _level,
          'skills': [
            for (final zone in widget.zones)
              for (final s in skills.getZoneSkills(zone.skillZoneId))
                {
                  'zone': zone.id,
                  'name': s.name,
                  'state': s.state.name,
                  'tries': s.attempts,
                },
          ],
        });
      case 'place':
        final progress = await challengeProgress(context);
        if (!mounted) return;
        final item = context
            .read<ShopService>()
            .items
            .where((i) => i.id == data['id'] && i.ownedWith(progress))
            .firstOrNull;
        if (data['id'] == null || item != null) {
          await placeAtHome((data['spot'] as num?)?.toInt() ?? -1, item);
        }
      case 'coin':
        final shop = context.read<ShopService>();
        final counted = await takeCoin(_today);
        if (counted) await shop.addCoins(1);
        reply('purse', {'purse': shop.coins, 'coins': await coinsLeft(_today)});
      case 'at':
        widget.onZoneReached('${data['zone']}');
      case 'tune':
        await context.read<AudioManager>().playPlaceMusic('${data['place']}');
      case 'enter':
        final zone = widget.zones.where((z) => z.id == data['zone']);
        if (zone.isNotEmpty && widget.totalStars >= zone.first.requiredStars) {
          widget.onZoneReached(zone.first.id);
          Navigator.pushNamed(context, '/${zone.first.id}');
        }
      case 'boss':
        final id = '${data['zone']}';
        final zone = widget.zones.where((z) => z.id == id);
        final open = placeAnimals.containsKey(id)
            ? (await placeProgress(id)).parts == 3
            : zone.isNotEmpty && widget.totalStars >= zone.first.requiredStars;
        if (!open) return;
        final have = await powers();
        final met = (await BossBattleScreen.beaten()).contains(id);
        final won = (await bossRanks())[id] ?? 0;
        if (!mounted) return;
        _boss = WorldBoss(id,
            level: _level, powers: have, rank: met ? min(won + 1, topRank) : 0);
        reply('fight', {..._boss!.toMessage(), 'step': 'meet'});
      case 'power':
        await pickPower('${data['id']}', _level);
        reply('powers', {...await powersMessage(_level), 'chose': data['id']});
      case 'bossLeave':
        _boss = null;
      case 'bossAsk':
        final q = _boss?.ask(context.read<AdaptiveDifficultyService>(),
            dare: data['dare'] == true);
        if (q == null) return;
        reply('bossQuestion', {
          'q': {
            'question': q.question,
            'options': q.options,
            'way': asking.answerWay(q),
          },
        });
      case 'bossAnswer':
        final q = _boss?.question;
        final choice = data['choice'];
        if (q == null || choice is! num) return;
        final retry = _boss!.second;
        final right = _boss!.answer(choice.toInt())!;
        // Only the first go says whether the child knew it, and missing a
        // question above their level says nothing about it.
        if (!retry && (right || _boss!.harder == 0)) {
          unawaited(context.read<AdaptiveDifficultyService>().recordAnswer(
              skillId: '', subject: q.subject, wasCorrect: right));
        }
        if (_boss!.question != null) {
          return reply('bossAgain', {'hint': q.hint});
        }
        await _sendFight(reply, {
          'step': 'answer',
          'right': right,
          'blocked': retry && right,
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
        _trail = null;
        if (data['trail'] == true) {
          _quest = null;
          _trail = TrailQuest(
              zone.first.id, context.read<AdaptiveDifficultyService>());
          return reply('quest', {'quest': _trail!.toMessage()});
        }
        // Something new to mend each time; once the crystal is whole they
        // come round again.
        final past = context
            .read<QuestSessionHistoryService>()
            .recentSessions(zoneId: zone.first.id, limit: 200);
        final lit =
            (await crystalShards()).where((id) => id == zone.first.id).length;
        if (!mounted) return;
        _quest = WorldQuest.start(
          zone.first,
          turn: lit < 3 ? lit : past.length,
          skills: context
              .read<SkillProvider>()
              .getZoneSkills(zone.first.skillZoneId),
          levels: context.read<AdaptiveDifficultyService>(),
          recentSessions: context
              .read<QuestSessionHistoryService>()
              .recentSessions(limit: 40),
          dueSkillIds:
              context.read<SpacedRepetitionService>().dueSkillIds.toSet(),
          practised: context.read<SpacedRepetitionService>().skillIdsByReview,
        );
        // A child's first quest is on the island. After that they may take the
        // sky path instead.
        if (lit > 0 || widget.totalStars > 0) {
          _quest?.run = asking.skyMessage(subjectOfSkill(_quest!.skill.id),
              context.read<AdaptiveDifficultyService>());
        }
        reply('quest', {'quest': _quest?.toMessage()});
      case 'claim':
        await (_trail == null ? _finishQuest(reply) : _finishTrail(reply));
      case 'ask':
        final BankQuestion q;
        var again = false;
        _askedAgain = null;
        if (_letterOf(data) != null) {
          final next = _trail?.current ?? _quest?.current;
          if (next == null) return reply('question', {'q': null});
          q = next;
          again = _quest?.currentReturns ?? false;
          _askedSubject = null;
        } else if (findKind('${data['block']}') case final find?) {
          q = context.read<AdaptiveDifficultyService>().placeQuestion(find);
          _askedSubject = q.subject;
        } else if (data['block'] == 'visitor') {
          final levels = context.read<AdaptiveDifficultyService>();
          final (helped, _) = await visitorsHelped(_today);
          q = visitorPuzzle(helped, yearOf(levels.levelOf('numeracy')));
          _askedSubject = null;
        } else {
          final levels = context.read<AdaptiveDifficultyService>();
          final (picked, owed) = pickBlockQuestion('${data['zone']}', levels);
          q = picked;
          _askedSubject = q.subject;
          _askedAgain = owed;
        }
        reply('question', {
          'q': {
            'question': q.question,
            'again': again,
            'back': _askedAgain != null,
            'options': q.options,
            'way': asking.answerWay(q),
            'correct': q.correct,
            'hint': q.hint,
            'explanation': q.explanation,
            if (_letterOf(data) != null && _trail != null)
              'trail': _trail!.more ? 1 : 2,
          },
        });
      case 'story':
        if (widget.zones.any((z) => z.id == data['zone'])) {
          await pickStory('${data['zone']}', '${data['pick']}');
        }
      case 'friend':
        final zone = data['zone'];
        final won = (await BossBattleScreen.beaten()).contains(zone);
        await takeFriend(won ? '$zone' : null);
      case 'answered':
        if (data['right'] == true) {
          unawaited(growFriend().then((grown) {
            if (grown != null && mounted) reply('friend', grown);
          }));
        }
        if (_letterOf(data) != null) {
          _trail?.answer(right: data['right'] == true);
          // The quest's score moves the level once, when it is finished.
          final missed = _quest?.currentSkillId;
          _quest?.answer(right: data['right'] == true);
          if (missed != null && data['right'] != true) {
            await context
                .read<AdaptiveDifficultyService>()
                .tryAgain(missed, missed: true);
          }
          if (data['hint'] == true) _quest?.hintsUsed++;
          return;
        }
        // Only the first try says whether the child knew it.
        final subject = _askedSubject;
        _askedSubject = null;
        final owed = _askedAgain;
        _askedAgain = null;
        if (subject == null) return;
        final levels = context.read<AdaptiveDifficultyService>();
        if (owed != null) {
          await levels.tryAgain(owed, missed: data['right'] != true);
        }
        await levels.recordAnswer(
          skillId: '',
          subject: subject,
          wasCorrect: data['right'] == true,
        );
      case 'solved':
        if (_letterOf(data) case final letter?) {
          if ((_trail?.collect(letter) ?? false) && _trail!.done) {
            await _finishTrail(reply);
          }
          if ((_quest?.collect(letter) ?? false) && _quest!.done) {
            await _finishQuest(reply);
          }
          return;
        }
        final block = '${data['block']}';
        if (block.startsWith('pal-')) return; // counted as a favour
        if (findKind(block) != null) _found.add(block);
        final done = await _solvedToday();
        if (done.contains(block)) return;
        final prefs = await SharedPreferences.getInstance();
        // Saved before paying, so a reload can never pay twice.
        await prefs.setStringList(_solvedKey, [_today, ...done, block]);
        if (block == 'visitor') await helpVisitor(_today);
        reply('purse', await _pay(coinsForFind(block), findXp, reply));
        for (final (i, z) in widget.zones.indexed) {
          if (block == 'chest-$i') await _reach('chest:${z.id}', reply);
        }
      case 'pal':
        final name = '${data['name']}', kind = '${data['kind']}';
        final now = await palMoment(_today, name, kind);
        if (now == null || !mounted) return;
        final paid =
            (kind == 'favour' ? favourPrize : 0) + now.won * heartPrize;
        reply('pal', {
          'name': name,
          'points': now.points,
          if (paid > 0) ...{'paid': paid, ...await _pay(paid, paid, reply)},
        });
      case 'dug':
        await _reach('dig:${data['zone']}', reply);
      case 'rare':
        final zone = widget.zones.where((z) => z.id == data['zone']);
        if (zone.isEmpty || !await findRare(zone.first.id)) return;
        reply('purse', await _pay(rarePrize, rarePrize, reply));
      case 'spotted':
        final place = '${data['place']}';
        if (!await spotAnimal(place, '${data['id']}')) return;
        await _payStep(placePrizes[place]!.animals, spotPrize, reply);
      case 'part':
        final place = '${data['place']}', part = data['part'];
        if (part is! num || !allFound(place, part.toInt(), _found)) return;
        _found.clear();
        final skills = context.read<SkillProvider>();
        if (!await finishPart(place, part.toInt())) return;
        await countWorldStars(skills);
        await _payStep(placePrizes[place]!.story, partPrize, reply);
      case 'game':
        final id = '${data['id']}';
        final subject = gameSubjects[id];
        if (subject == null) return;
        final levels = context.read<AdaptiveDifficultyService>();
        reply('game', asking.gameMessage(id, levels.levelOf(subject)));
      case 'played':
        final id = '${data['id']}';
        final right = (data['right'] as num?)?.toInt() ?? 0;
        if (!gameSubjects.containsKey(id)) return;
        final had = medalCount(await gameBests());
        final record = await keepBest(id, right);
        final bests = await gameBests();
        final best = bests[id] ?? 0;
        final prizes =
            ShopDatabase.earned(Challenge.medals, had, medalCount(bests));
        final done = await _solvedToday();
        final coins = done.contains('game-$id') ? 0 : coinsForGame(right);
        if (coins > 0) {
          await (await SharedPreferences.getInstance())
              .setStringList(_solvedKey, [_today, ...done, 'game-$id']);
        }
        final paid = coins > 0 ? await _pay(coins, coins, reply) : null;
        reply('played', {
          ...?paid,
          'coins': coins,
          'record': record,
          'best': best,
          'unlocks': [
            ...?paid?['unlocks'] as List?,
            for (final item in prizes) item.name,
          ],
        });
        if (prizes.isNotEmpty && mounted) await _sendWardrobe(reply);
        await _reach('game:$id', reply);
    }
  }

  /// Adds coins and XP, and says what they brought.
  Future<Map<String, Object?>> _pay(
      int coins, int xp, World3DSend reply) async {
    final shop = context.read<ShopService>();
    final avatars = context.read<AvatarProvider>();
    await shop.addCoins(coins);
    final before = avatars.avatar?.level ?? 1;
    await avatars.addExperience(xp);
    final now = avatars.avatar?.level ?? 1;
    if (now > before && mounted) {
      await _sendWardrobe(reply);
      reply('powers', await powersMessage(_level));
    }
    return {
      'purse': shop.coins,
      'level': now > before ? now : null,
      'unlocks': [
        for (final item in ShopDatabase.earned(Challenge.level, before, now))
          item.name,
      ],
    };
  }

  /// Pays for one more step in a challenge, with anything it earned.
  Future<void> _payStep(Challenge what, int prize, World3DSend reply) async {
    final paid = await _pay(prize, prize, reply);
    if (!mounted) return;
    final now = (await challengeProgress(context))[what]!;
    final items = ShopDatabase.earned(what, now - 1, now);
    reply('purse', {
      ...paid,
      'unlocks': [
        ...paid['unlocks'] as List,
        for (final item in items) item.name,
      ],
    });
    if (items.isNotEmpty && mounted) await _sendWardrobe(reply);
  }

  int get _level => context.read<AvatarProvider>().avatar?.level ?? 1;

  Future<Map<String, Object?>> _wardrobe() async {
    final progress = await challengeProgress(context);
    if (!mounted) return const {};
    return wardrobeMessage(
      context.read<AvatarProvider>().avatar!,
      context.read<ShopService>(),
      progress,
      year:
          yearOf(context.read<AdaptiveDifficultyService>().levelOf('numeracy')),
    );
  }

  Future<void> _sendWardrobe(World3DSend reply) async {
    final message = await _wardrobe();
    if (mounted) reply('shop', message);
  }

  /// The child has already worked out the money. The price and the purse are
  /// checked here all the same.
  Future<void> _buy(String id, World3DSend reply) async {
    final shop = context.read<ShopService>();
    final avatars = context.read<AvatarProvider>();
    final bought = await shop.purchaseItem(id);
    if (bought) await wear(ShopDatabase.find(id)!, avatars, shop, on: true);
    if (!mounted) return;
    reply('shop', {...await _wardrobe(), 'bought': bought ? id : null});
  }

  Future<void> _wear(String id, bool on, World3DSend reply) async {
    final shop = context.read<ShopService>();
    final avatars = context.read<AvatarProvider>();
    final progress = await challengeProgress(context);
    final item = wardrobe(avatars.avatar!, shop)
        .where((i) => i.id == id && i.ownedWith(progress))
        .firstOrNull;
    if (item != null) await wear(item, avatars, shop, on: on);
    if (mounted) await _sendWardrobe(reply);
  }

  /// The fight after one step. A win is saved and paid before it is shown.
  Future<void> _sendFight(World3DSend reply, Map<String, Object?> step) async {
    final boss = _boss!;
    final skills = context.read<SkillProvider>();
    String? prize;
    if (boss.fight.won && !boss.paid) {
      boss.paid = true;
      prize = await BossBattleScreen.claimWin(context, boss.zoneId);
      await countWorldStars(skills);
      final story = placePrizes[boss.zoneId]?.story;
      if (story != null && boss.fight.rank == 0) {
        for (final item in ShopDatabase.earned(story, 3, 4)) {
          prize = '$prize\nNew for you: ${item.name}!';
        }
      }
      if (await winRank(boss.zoneId, boss.fight.rank) && mounted) {
        await _pay(rankPrize, rankPrize, reply);
        prize = '$prize\n+${money(rankPrize)} more for rematch '
            '${boss.fight.rank} of $topRank';
      }
    }
    if (!mounted) return;
    reply('fight', {
      ...boss.toMessage(),
      ...step,
      'prize': prize,
      'purse': context.read<ShopService>().coins,
    });
    if (prize != null) {
      await _sendWardrobe(reply);
      reply('powers', await powersMessage(_level));
    }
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
    final reviews = context.read<SpacedRepetitionService>();
    final skills = context.read<SkillProvider>();
    // The skill can earn stars too, so count them all.
    const stars = WorldMapViewModel(zones: []);
    final had = stars.calculateTotalStars(skills);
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
      for (final MapEntry(key: id, value: right) in quest.recalled.entries) {
        // Right before it was due proves little, so its date stays.
        if (!right || reviews.isDue(id)) {
          await reviews.recordSession(skillId: id, accuracy: right ? 1 : 0);
        }
      }
      final before = await crystalShards();
      await plant(quest.zone.id, before, DateTime.now());
      final whole = wholeCrystals(before);
      final crystal = await lightShard(quest.zone.id);
      await countWorldStars(skills);
      final crystalItems = ShopDatabase.earned(
          Challenge.crystals, whole, wholeCrystals(await crystalShards()));
      final garden = (await gardens(before, DateTime.now()))[quest.zone.id];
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
        'coins': reward.coinsAwarded,
        'level': reward.leveledUp ? reward.newLevel : null,
        'unlocks': [
          ...result.unlockNames,
          for (final item in crystalItems) item.name,
        ],
        'purse': result.coinBalance,
        'crystal': crystal,
        'stars': stars.calculateTotalStars(skills) - had,
        'garden': garden,
      });
      reply('progress', _progress());
      reply('trip', {'trip': await _trip()});
      await _sendWardrobe(reply);
      reply('powers', await powersMessage(_level));
    } catch (e) {
      debugPrint('Quest reward failed: $e');
      reply('reward', {'zone': quest.zone.id, 'failed': true});
    } finally {
      _paying = false;
    }
  }

  /// Saves the levels the trail found. The child hears that quests will fit
  /// them, never a level or a score.
  Future<void> _finishTrail(World3DSend reply) async {
    final trail = _trail;
    if (trail == null || !trail.done || _paying) return;
    _paying = true;
    final shop = context.read<ShopService>();
    final guardian = guardianForZone(trail.zoneId)!;
    try {
      await context.read<AdaptiveDifficultyService>().place(trail.levels);
      _trail = null;
      await shop.addCoins(TrailQuest.coins);
      reply('reward', {
        'zone': trail.zoneId,
        'trail': true,
        'title': 'You found your trail!',
        'says': 'Now ${guardian.name} can pick quests that fit you just right.',
        'coins': TrailQuest.coins,
        'unlocks': const <String>[],
        'purse': shop.coins,
      });
      await _sendWardrobe(reply);
    } finally {
      _paying = false;
    }
  }

  /// What a parent can change while the world is open.
  Future<Map<String, Object?>> _settings() async {
    final levels = context.read<AdaptiveDifficultyService>();
    final look = context.read<VisualAccessibilityService>();
    final sound = context.read<AudioManager>().isSfxEnabled;
    // Read from the service too: the page rebuilds a moment after a change.
    final still = look.reduceMotion || MediaQuery.of(context).disableAnimations;
    return {
      'sound': sound,
      'reduceMotion': still,
      'large': look.largeText,
      'spaced': look.easySpacing,
      'read': (await QuizPreferencesService.load()).autoReadQuestions,
      'rest': await restMinutes(),
      'trip': await _trip(),
      'focus': [
        if (levels.focus case final focus?)
          for (final zone in widget.zones)
            if (SkillDatabase.getZoneSkills(zone.skillZoneId)
                .any((s) => subjectOfSkill(s.id) == focus))
              zone.id,
      ],
    };
  }

  /// Today's trip, or null before the first quest is finished and when a parent
  /// has turned trips off.
  Future<Map<String, Object?>?> _trip() async {
    final levels = context.read<AdaptiveDifficultyService>();
    final due = context.read<SpacedRepetitionService>().dueSkillIds.toSet();
    if (!await tripsOn() || (await crystalShards()).isEmpty) return null;
    final solved = await _solvedToday();
    if (!mounted) return null;
    final open = [
      for (final z in widget.zones)
        if (widget.totalStars >= z.requiredStars) z.id,
    ];
    // Lower is a better time to practise: what a parent chose, then skills
    // due again, then the subject with the lowest level.
    int ready(String what) {
      final zone = widget.zones.where((z) => z.id == what).firstOrNull;
      if (zone == null) return what == levels.focus ? -2 : levels.levelOf(what);
      final skills = SkillDatabase.getZoneSkills(zone.skillZoneId);
      if (skills.isEmpty) return 99;
      if (skills.any((s) => subjectOfSkill(s.id) == levels.focus)) return -2;
      if (skills.any((s) => due.contains(s.id))) return -1;
      return skills
          .map((s) => levels.levelOf(subjectOfSkill(s.id)))
          .reduce(min);
    }

    final trip = await tripFor(
        _today,
        () => planTrip(
              open,
              {
                for (final (i, z) in widget.zones.indexed)
                  if (solved.contains('chest-$i')) z.id,
              },
              ready,
              Random(),
            ));
    // A chest opened before the trip was made counts.
    final chest = trip.stops.first;
    final i = widget.zones.indexWhere((z) => 'chest:${z.id}' == chest);
    if (solved.contains('chest-$i') && await reachStop(_today, chest) != null) {
      trip.done.add(chest);
    }
    return {
      'stops': [
        for (final stop in trip.stops)
          {
            'kind': stop.split(':').first,
            'id': stop.split(':').last,
            'done': trip.done.contains(stop),
          },
      ],
      'count': await tripsDone(),
    };
  }

  /// Marks one stop, and pays when it was the last.
  Future<void> _reach(String stop, World3DSend reply) async {
    if (!await tripsOn()) return;
    final finished = await reachStop(_today, stop);
    if (finished == null || !mounted) return;
    final paid = finished ? await _pay(tripPrize, tripPrize, reply) : null;
    final count = await tripsDone();
    final items = finished
        ? ShopDatabase.earned(Challenge.trips, count - 1, count)
        : const <ShopItem>[];
    final trip = await _trip();
    if (!mounted) return;
    reply('trip', {
      'trip': trip,
      if (paid != null) ...{
        ...paid,
        'won': tripPrize,
        'unlocks': [
          ...paid['unlocks'] as List,
          for (final item in items) item.name,
        ],
      },
    });
    if (items.isNotEmpty) await _sendWardrobe(reply);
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
      List<String> done,
      List<String> beaten,
      List<String> shards,
      Map<String, Map<String, Object?>> sizes,
      Map<String, String> picks,
      Map<String, int> ranks) {
    final avatar = context.read<AvatarProvider>().avatar!;
    final skills = context.read<SkillProvider>();
    final hero = avatar.baseCharacter.toLowerCase();
    return {
      'hero': CompanionCatalog.ids.contains(hero) ? hero : 'bear',
      // For fur that is neither natural nor from the shop, in old saves.
      'skin': avatar.skinColor,
      'stars': widget.totalStars,
      'at': widget.startZoneId,
      'done': done,
      'quest': _trail?.toMessage() ?? _quest?.toMessage(),
      // Offered until the child's levels are known.
      'place': !context.read<AdaptiveDifficultyService>().placed,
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
            'pick': picks[zone.id],
            'boss': {
              'name': bossForZone(zone.id).name,
              'model': bossForZone(zone.id).model,
              'wears': HeroSprite.wearables[bossForZone(zone.id).accessoryId],
              'beaten': beaten.contains(zone.id),
              ...?sizes[zone.id],
              'rank': ranks[zone.id] ?? 0,
            },
            if (guardianForZone(zone.id) case final guardian?)
              'guardian': {
                'name': guardian.name,
                'title': guardian.title,
                'says': guardian.questHook,
                'quests': WorldQuest.words.containsKey(zone.id),
                'model': guardianModels[zone.id]!.$1,
                'wears': guardianModels[zone.id]!.$2,
              },
          },
      ],
    };
  }

  @override
  Widget build(BuildContext context) => Stack(
        children: [
          World3DFrame(onMessage: _onMessage),
          // Laid out but never shown: fetches the colour emoji font for the
          // other screens, once the world no longer needs the connection.
          if (_playing)
            const Offstage(
              child: Text('🌲🌌🔢📖🔬🎨🧠🏟️⭐🔒🐻🎯🎮🛍️🏆🌏▶️💡✨'),
            ),
        ],
      );
}
