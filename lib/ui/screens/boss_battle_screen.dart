import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/core/data/zone_boss_data.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/features/boss/boss_fight.dart';
import 'package:brightbound_adventures/features/world3d/world_powers.dart';
import 'package:brightbound_adventures/features/world3d/world_question.dart';
import 'package:brightbound_adventures/ui/themes/index.dart';
import 'package:brightbound_adventures/ui/widgets/animated_character.dart';
import 'package:brightbound_adventures/ui/widgets/hero_sprite.dart';
import 'package:brightbound_adventures/ui/widgets/loading_screen.dart';
import 'package:brightbound_adventures/ui/widgets/question_text.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// A battle against one zone's boss, using that zone's own questions.
class BossBattleScreen extends StatefulWidget {
  const BossBattleScreen({
    super.key,
    required this.zoneId,
    this.pick = pickWorldQuestion,
  });

  final String zoneId;

  /// Tests pass known questions here.
  final BankQuestion Function(String zoneId, AdaptiveDifficultyService levels)
      pick;

  static const _beatenKey = 'beaten_bosses';

  /// Zone ids (`word-woods`) whose boss is already a friend.
  static Future<List<String>> beaten() async =>
      (await SharedPreferences.getInstance()).getStringList(_beatenKey) ?? [];

  /// Saves the win and pays today's prize. Returns what to tell the child.
  static Future<String> claimWin(BuildContext context, String zoneId) async {
    // Read before the first await: the screen may close meanwhile.
    final rewards = context.read<RewardTransactionService>();
    final avatars = context.read<AvatarProvider>();
    final day = DateTime.now().toIso8601String().split('T').first;
    final boss = bossForZone(zoneId);
    final id = 'boss-$zoneId-$day';
    final again = await rewards.peek(id) != null;
    // One prize a day for each boss. The id makes a second win pay nothing.
    await rewards.apply(
      QuestOutcome(
        outcomeId: id,
        xpEarned: ZoneBoss.xp,
        correctAnswers: 0,
        totalQuestions: 0,
        accuracy: 0,
        zoneId: zoneId,
        bonusCoins: boss.bonus,
      ),
      avatarProvider: avatars,
    );
    final prefs = await SharedPreferences.getInstance();
    final before = await beaten();
    final after = {...before, zoneId}.toList();
    await prefs.setStringList(_beatenKey, after);
    final items =
        ShopDatabase.earned(Challenge.bosses, before.length, after.length);
    return [
      again
          ? 'You already won today\'s prize. Come back tomorrow for more!'
          : '+${money(boss.prize)} to spend and +${ZoneBoss.xp} XP',
      for (final item in items) 'New to wear or do: ${item.name}!',
    ].join('\n');
  }

  @override
  State<BossBattleScreen> createState() => _BossBattleScreenState();
}

class _BossBattleScreenState extends State<BossBattleScreen> {
  late final String _zone = widget.zoneId.replaceAll('_', '-');
  late final ZoneBoss _boss = bossForZone(_zone);
  late BossFight _fight = _newFight();
  BankQuestion? _question; // null on the intro and result pages
  int? _chosen;
  String? _prize;
  final _continue = GlobalKey();

  Map<Power, int> _powers = const {};

  @override
  void initState() {
    super.initState();
    powers().then((have) {
      if (!mounted) return;
      setState(() {
        _powers = have;
        if (_question == null) _fight = _newFight();
      });
    });
  }

  BossFight _newFight() => BossFight(
        level: context.read<AvatarProvider>().avatar?.level ?? 1,
        extraHearts: _powers[Power.heart] ?? 0,
        megaHit: 2 + (_powers[Power.star] ?? 0),
      );

  void _start() {
    setState(() {
      _fight = _newFight();
      _prize = null;
    });
    _next();
  }

  void _next() {
    if (_fight.won || _fight.lost) {
      if (_fight.won) _win();
      setState(() => _question = null);
      return;
    }
    final adaptive = context.read<AdaptiveDifficultyService>();
    setState(() {
      _question = widget.pick(_zone, adaptive);
      _chosen = null;
    });
  }

  void _answer(int index) {
    if (_chosen != null) return;
    final question = _question!;
    final correct = index == question.correct;
    context.read<AdaptiveDifficultyService>().recordAnswer(
          skillId: '',
          subject: question.subject,
          wasCorrect: correct,
        );
    final audio = context.read<AudioManager>();
    correct ? audio.playCorrectAnswer() : audio.playIncorrectAnswer();
    setState(() {
      _chosen = index;
      _fight.answer(correct: correct);
    });
    // On a small phone the explanation can push this below the screen.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final target = _continue.currentContext;
      if (target != null) Scrollable.ensureVisible(target, alignment: 1);
    });
  }

  Future<void> _win() async {
    final prize = await BossBattleScreen.claimWin(context, _zone);
    if (mounted) setState(() => _prize = prize);
  }

  @override
  Widget build(BuildContext context) {
    final question = _question;
    return Theme(
      data: AppTheme.lightTheme(),
      child: Builder(
        builder: (context) => Scaffold(
          extendBodyBehindAppBar: true,
          appBar: AppBar(
            backgroundColor: Colors.transparent,
            foregroundColor: AppColors.textPrimary,
            title: const Text(
              'Boss battle',
              style: TextStyle(color: AppColors.textPrimary),
            ),
          ),
          body: CustomPaint(
            painter: SkyPainter(0),
            child: SafeArea(
              child: LayoutBuilder(
                builder: (context, box) {
                  final wide = box.maxWidth >= 900;
                  final stage = _stage(context, wide ? 220 : 110);
                  final page = SingleChildScrollView(
                    padding: const EdgeInsets.all(16),
                    child: Center(
                      child: ConstrainedBox(
                        constraints: const BoxConstraints(maxWidth: 640),
                        child: Card(
                          child: Padding(
                            padding: const EdgeInsets.all(20),
                            child: question == null
                                ? _message(context)
                                : _ask(context, question),
                          ),
                        ),
                      ),
                    ),
                  );
                  return wide
                      ? Row(children: [
                          Expanded(child: Center(child: stage)),
                          Expanded(child: Center(child: page)),
                        ])
                      : Column(children: [stage, Expanded(child: page)]);
                },
              ),
            ),
          ),
        ),
      ),
    );
  }

  /// The hero and the boss, each under their own health.
  Widget _stage(BuildContext context, double size) {
    final avatar = context.watch<AvatarProvider>().avatar;
    final right = _chosen != null && _chosen == _question?.correct;
    final wrong = _chosen != null && !right;
    final still = MediaQuery.of(context).disableAnimations;

    Widget fighter(String name, Widget health, Widget body, bool hit) => Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Card(
              child: Padding(
                padding:
                    const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                child: Column(
                  children: [
                    Text(name, style: Theme.of(context).textTheme.titleSmall),
                    health,
                  ],
                ),
              ),
            ),
            AnimatedSlide(
              duration: Duration(milliseconds: still ? 0 : 180),
              offset: hit ? const Offset(0, .08) : Offset.zero,
              child: AnimatedScale(
                duration: Duration(milliseconds: still ? 0 : 180),
                scale: hit ? .85 : 1,
                child: body,
              ),
            ),
          ],
        );

    final boss = HeroSprite(
      character: _boss.model,
      size: size * 1.9,
      pose: wrong || _fight.won ? HeroPose.cheer : HeroPose.idle,
      accessoryId: _boss.accessoryId,
    );
    return FittedBox(
      fit: BoxFit.scaleDown,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 12),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.end,
          children: [
            fighter(
              avatar?.name ?? 'You',
              _pips(_fight.hearts, _fight.maxHearts, Icons.favorite,
                  Icons.favorite_border, AppColors.primary, 'hearts'),
              AnimatedCharacter(
                character: avatar?.baseCharacter ?? 'bear',
                skinColor: avatar?.skinColor,
                outfitId: avatar?.outfitId,
                accessoryId: avatar?.accessoryId ?? '',
                size: size,
                animation: right || _fight.won
                    ? CharacterAnimation.celebrating
                    : CharacterAnimation.idle,
              ),
              wrong,
            ),
            SizedBox(width: size * .2),
            fighter(
              _boss.name,
              _pips(_fight.bossHealth, BossFight.bossMaxHealth, Icons.star,
                  Icons.star_border, AppColors.reward, 'boss health'),
              _fight.won
                  ? boss
                  : ColorFiltered(
                      colorFilter: ColorFilter.mode(
                          AppColors.secondary.withValues(alpha: .55),
                          BlendMode.srcATop),
                      child: boss,
                    ),
              right,
            ),
          ],
        ),
      ),
    );
  }

  Widget _pips(int now, int max, IconData full, IconData empty, Color colour,
          String what) =>
      Semantics(
        label: '$now of $max $what',
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            for (var i = 0; i < max; i++)
              Icon(i < now ? full : empty, size: 20, color: colour),
          ],
        ),
      );

  /// Intro, win and try-again pages.
  Widget _message(BuildContext context) {
    final text = Theme.of(context).textTheme;
    final (title, says) = _fight.won
        ? ('You made a friend!', _boss.farewell)
        : _fight.lost
            ? ('So close!', 'Every try makes you stronger. Have another go?')
            : (_boss.name, _boss.taunt);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(title, style: text.headlineSmall, textAlign: TextAlign.center),
        const SizedBox(height: 12),
        Text(says, style: text.bodyLarge, textAlign: TextAlign.center),
        const SizedBox(height: 12),
        if (_fight.won)
          Text(_prize ?? '',
              style: text.titleMedium, textAlign: TextAlign.center)
        else if (!_fight.lost)
          Text(
            'Right answers knock off a star. A wrong answer costs a heart. '
            'Three right answers charge your star power.',
            style: text.bodyMedium,
            textAlign: TextAlign.center,
          ),
        const SizedBox(height: 20),
        FilledButton(
          onPressed: _fight.won ? () => Navigator.pop(context) : _start,
          child: Text(_fight.won
              ? 'Back to the adventure'
              : _fight.lost
                  ? 'Try again'
                  : 'Start the battle'),
        ),
        const SizedBox(height: 8),
        OutlinedButton(
          onPressed: _fight.won ? _start : () => Navigator.pop(context),
          child: Text(_fight.won ? 'Play again' : 'Not now'),
        ),
      ],
    );
  }

  Widget _ask(BuildContext context, BankQuestion q) {
    final text = Theme.of(context).textTheme;
    final chosen = _chosen;
    final right = chosen == q.correct;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        QuestionText(q.question,
            style: text.titleLarge!, textAlign: TextAlign.center),
        const SizedBox(height: 16),
        for (final (i, option) in q.options.indexed)
          Padding(
            padding: const EdgeInsets.only(bottom: 10),
            child: OutlinedButton.icon(
              onPressed: chosen == null ? () => _answer(i) : null,
              style: OutlinedButton.styleFrom(
                minimumSize: const Size.fromHeight(56),
                disabledForegroundColor: AppColors.textPrimary,
              ),
              icon: chosen == null
                  ? null
                  : i == q.correct
                      ? const Icon(Icons.check_circle, color: AppColors.success)
                      : i == chosen
                          ? const Icon(Icons.cancel, color: AppColors.error)
                          : null,
              label: Text(option, textAlign: TextAlign.center),
            ),
          ),
        if (chosen != null) ...[
          Semantics(
            liveRegion: true,
            child: Text(
              '${right ? 'Great hit!' : 'Good try.'} '
              '${q.explanation}',
              style: text.bodyLarge,
            ),
          ),
          const SizedBox(height: 12),
          if (_fight.powerReady) ...[
            Text('Star power is ready!', style: text.titleMedium),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                FilledButton.icon(
                  onPressed: () => setState(_fight.useMegaHit),
                  icon: const Icon(Icons.bolt),
                  label: Text('Mega hit: ${_fight.megaHit} stars'),
                ),
                if (_fight.canHeal)
                  FilledButton.icon(
                    onPressed: () => setState(_fight.useHeal),
                    icon: const Icon(Icons.favorite),
                    label: const Text('Heal: 1 heart'),
                  ),
              ],
            ),
            const SizedBox(height: 12),
          ],
          FilledButton(
              key: _continue, onPressed: _next, child: const Text('Continue')),
        ],
      ],
    );
  }
}
