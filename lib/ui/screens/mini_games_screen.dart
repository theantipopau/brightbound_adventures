import 'package:flutter/material.dart';
import 'dart:math' as math;
import 'package:brightbound_adventures/ui/themes/index.dart';
import 'dart:async';
import 'package:brightbound_adventures/features/mini_games/memory_match_game.dart';
import 'package:brightbound_adventures/features/mini_games/pattern_puzzle_game.dart';
import 'package:brightbound_adventures/features/mini_games/word_search_game.dart';

import 'package:brightbound_adventures/ui/widgets/visual_effects/particle_background.dart';
import 'package:brightbound_adventures/ui/widgets/visual_effects/screen_shaker.dart';
import 'package:brightbound_adventures/ui/transitions/app_routes.dart';

/// Improved Mini Games Screen with enhanced GUI and better gameplay
class MiniGamesScreen extends StatefulWidget {
  const MiniGamesScreen({super.key});

  @override
  State<MiniGamesScreen> createState() => _MiniGamesScreenState();
}

class _MiniGamesScreenState extends State<MiniGamesScreen>
    with TickerProviderStateMixin {
  late AnimationController _entranceController;
  late AnimationController _floatController;

  String _selectedDifficulty = 'easy';

  @override
  void initState() {
    super.initState();
    _entranceController = AnimationController(
      duration: const Duration(milliseconds: 800),
      vsync: this,
    )..forward();

    _floatController = AnimationController(
      duration: const Duration(milliseconds: 2000),
      vsync: this,
    );
  }

  @override
  void dispose() {
    _entranceController.dispose();
    _floatController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final reduceMotion = MediaQuery.of(context).disableAnimations;
    return Scaffold(
      body: TickerMode(
        enabled: !reduceMotion,
        child: Stack(children: [
          Container(
            decoration: BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [
                  Colors.purple.shade700,
                  Colors.purple.shade900,
                  Colors.indigo.shade900,
                ],
              ),
            ),
          ),
          if (!reduceMotion)
            const ParticleBackground(
              particles: ['🎮', '👾', '✨', '🎲', '🧩'],
              particleCount: 8,
              speedMultiplier: 0.35,
            ),
          SafeArea(
            child: Column(
              children: [
                // Header
                Padding(
                  padding: const EdgeInsets.all(20),
                  child: Row(
                    children: [
                      IconButton(
                        tooltip: 'Back',
                        icon: const Icon(Icons.arrow_back,
                            color: Colors.white, size: 28),
                        onPressed: () => Navigator.pop(context),
                      ),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.center,
                          children: [
                            Text(
                              '🎮 Mini Games',
                              textAlign: TextAlign.center,
                              textScaler: MediaQuery.textScalerOf(context)
                                  .clamp(maxScaleFactor: 1.3),
                              style: TextStyle(
                                color: Colors.white,
                                fontSize: 32,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                            SizedBox(height: 4),
                            Text(
                              'Quick games to boost your skills!',
                              textAlign: TextAlign.center,
                              textScaler: MediaQuery.textScalerOf(context)
                                  .clamp(maxScaleFactor: 1.3),
                              style: TextStyle(
                                color: Colors.white70,
                                fontSize: 15,
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 48), // Balance the back button
                    ],
                  ),
                ),

                // Difficulty selector
                _buildDifficultySelector(),

                // Games Grid - Responsive
                Expanded(
                  child: LayoutBuilder(
                    builder: (context, constraints) {
                      // Determine grid layout based on available space
                      final width = constraints.maxWidth;
                      final crossAxisCount =
                          width >= 980 ? 3 : (width >= 560 ? 2 : 1);
                      final padding = width < 420 ? 12.0 : 20.0;
                      final spacing = width < 420 ? 12.0 : 18.0;
                      final availableWidth = width -
                          (padding * 2) -
                          (spacing * (crossAxisCount - 1));
                      final cardWidth = availableWidth / crossAxisCount;
                      final textScale = MediaQuery.textScalerOf(context)
                          .scale(1)
                          .clamp(1.0, 2.0);
                      final cardHeight =
                          (width < 420 ? 250.0 : 320.0) * textScale;

                      return AnimatedBuilder(
                        animation: _entranceController,
                        builder: (context, child) {
                          return GridView.count(
                            crossAxisCount: crossAxisCount,
                            physics: const BouncingScrollPhysics(),
                            padding: EdgeInsets.all(padding),
                            mainAxisSpacing: spacing,
                            crossAxisSpacing: spacing,
                            childAspectRatio: cardWidth / cardHeight,
                            children: [
                              _buildGameCard(
                                index: 0,
                                emoji: '🎯',
                                title: 'Target\nPractice',
                                description:
                                    'Tap the targets\nbefore time runs out!',
                                color: Colors.red,
                                game: () =>
                                    _launchGame(context, 'target_practice'),
                              ),
                              _buildGameCard(
                                index: 1,
                                emoji: '🧠',
                                title: 'Memory\nMatch',
                                description: 'Find matching\npairs quickly!',
                                color: Colors.deepPurple,
                                game: () => Navigator.push(
                                  context,
                                  ZoneEntryRoute(
                                    context: context,
                                    builder: (context) => MemoryMatchGame(
                                        difficulty: _selectedDifficulty),
                                  ),
                                ),
                              ),
                              _buildGameCard(
                                index: 2,
                                emoji: '⏱️',
                                title: 'Speed\nMaths',
                                description:
                                    'Solve problems\nas fast as you can!',
                                color: Colors.pink,
                                game: () => _launchGame(context, 'speed_round'),
                              ),
                              _buildGameCard(
                                index: 3,
                                emoji: '🎨',
                                title: 'Colour\nMatch',
                                description: 'Match the word\nto its colour!',
                                color: Colors.cyan,
                                game: () =>
                                    _launchGame(context, 'color_splash'),
                              ),
                              _buildGameCard(
                                index: 4,
                                emoji: '🧩',
                                title: 'Pattern\nPuzzle',
                                description: 'Complete the\nsequence!',
                                color: Colors.indigo,
                                game: () => Navigator.push(
                                  context,
                                  ZoneEntryRoute(
                                    context: context,
                                    builder: (context) => PatternPuzzleGame(
                                        difficulty: _selectedDifficulty),
                                  ),
                                ),
                              ),
                              _buildGameCard(
                                index: 5,
                                emoji: '🔤',
                                title: 'Word\nSearch',
                                description: 'Find hidden\nwords in the grid!',
                                color: Colors.teal,
                                game: () => Navigator.push(
                                  context,
                                  ZoneEntryRoute(
                                    context: context,
                                    builder: (context) => WordSearchGame(
                                        difficulty: _selectedDifficulty),
                                  ),
                                ),
                              ),
                            ],
                          );
                        },
                      );
                    },
                  ),
                ),
              ],
            ),
          ),
        ]),
      ),
    );
  }

  Widget _buildDifficultySelector() {
    const difficulties = ['easy', 'medium', 'hard'];
    const labels = {'easy': '🌱 Easy', 'medium': '🔥 Medium', 'hard': '⚡ Hard'};
    const colors = {
      'easy': Colors.green,
      'medium': Colors.orange,
      'hard': Colors.redAccent,
    };

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
      child: Wrap(
        alignment: WrapAlignment.center,
        crossAxisAlignment: WrapCrossAlignment.center,
        spacing: 4,
        runSpacing: 4,
        children: [
          const Text(
            'Difficulty:',
            style: TextStyle(
              color: Colors.white,
              fontSize: 14,
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(width: 12),
          ...difficulties.map((d) {
            final isSelected = _selectedDifficulty == d;
            final c = colors[d]!;
            return Padding(
                padding: const EdgeInsets.only(right: 8),
                child: Semantics(
                  button: true,
                  selected: isSelected,
                  child: GestureDetector(
                    onTap: () => setState(() {
                      _selectedDifficulty = d;
                      // Replay entrance animation so cards feel refreshed
                      _entranceController
                        ..reset()
                        ..forward();
                    }),
                    child: AnimatedContainer(
                      duration: const Duration(milliseconds: 200),
                      padding: const EdgeInsets.symmetric(
                          horizontal: 14, vertical: 15),
                      decoration: BoxDecoration(
                        color: isSelected
                            ? c
                            : Colors.white.withValues(alpha: 0.12),
                        borderRadius: BorderRadius.circular(20),
                        border: Border.all(
                          color: isSelected ? c : Colors.white30,
                          width: 1.5,
                        ),
                        boxShadow: isSelected
                            ? [
                                BoxShadow(
                                  color: c.withValues(alpha: 0.45),
                                  blurRadius: 10,
                                  offset: const Offset(0, 3),
                                )
                              ]
                            : [],
                      ),
                      child: Text(
                        labels[d]!,
                        style: TextStyle(
                          color: isSelected ? InkTokens.on(c) : Colors.white,
                          fontWeight:
                              isSelected ? FontWeight.bold : FontWeight.normal,
                          fontSize: 13,
                        ),
                      ),
                    ),
                  ),
                ));
          }),
        ],
      ),
    );
  }

  Widget _buildGameCard({
    required int index,
    required String emoji,
    required String title,
    required String description,
    required Color color,
    required VoidCallback game,
  }) {
    color = InkTokens.dark(color); // white words on it, and it on white
    final delay = index * 0.12;
    final animation = CurvedAnimation(
      parent: _entranceController,
      curve: Interval(delay, 1.0, curve: Curves.easeOutBack),
    );

    return AnimatedBuilder(
      animation: Listenable.merge([animation, _floatController]),
      builder: (context, child) {
        final reduceMotion = MediaQuery.of(context).disableAnimations;
        final float = reduceMotion
            ? 0.0
            : math.sin(_floatController.value * math.pi + index * 0.5) * 4;
        final scale = reduceMotion ? 1.0 : animation.value;
        // easeOutBack overshoots past 1.0; Opacity asserts 0..1.
        final opacity = reduceMotion ? 1.0 : animation.value.clamp(0.0, 1.0);
        final titleText = title.replaceAll('\n', ' ');

        return Transform.scale(
          scale: scale,
          child: Opacity(
            opacity: opacity,
            child: Transform.translate(
              offset: Offset(0, float),
              child: Tooltip(
                message: 'Play $titleText',
                child: Semantics(
                  button: true,
                  label: 'Play $titleText. $description',
                  child: Container(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                        colors: [
                          color.withValues(alpha: 0.95),
                          color.withValues(alpha: 0.75),
                        ],
                      ),
                      borderRadius: BorderRadius.circular(28),
                      boxShadow: [
                        BoxShadow(
                          color: color.withValues(alpha: 0.6),
                          blurRadius: 24,
                          offset: const Offset(0, 10),
                        ),
                      ],
                    ),
                    child: Material(
                      color: Colors.transparent,
                      child: InkWell(
                        onTap: game,
                        borderRadius: BorderRadius.circular(28),
                        splashColor: Colors.white.withValues(alpha: 0.3),
                        child: LayoutBuilder(
                          builder: (context, cardConstraints) {
                            final textScale = MediaQuery.textScalerOf(context)
                                .scale(1)
                                .clamp(1.0, 2.0);
                            final compact =
                                cardConstraints.maxHeight < 260 * textScale ||
                                    cardConstraints.maxWidth < 220;
                            final iconSize = compact ? 42.0 : 56.0;
                            final iconPadding = compact ? 12.0 : 16.0;
                            final titleSize = compact ? 18.0 : 21.0;
                            final bodySize = compact ? 11.0 : 13.0;

                            return Padding(
                              padding: EdgeInsets.all(compact ? 14 : 20),
                              child: Column(
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceBetween,
                                children: [
                                  Container(
                                    padding: EdgeInsets.all(iconPadding),
                                    decoration: BoxDecoration(
                                      color:
                                          Colors.white.withValues(alpha: 0.25),
                                      shape: BoxShape.circle,
                                      boxShadow: [
                                        BoxShadow(
                                          color: Colors.white
                                              .withValues(alpha: 0.32),
                                          blurRadius: 16,
                                          spreadRadius: 1,
                                        ),
                                      ],
                                    ),
                                    child: Text(
                                      emoji,
                                      style: TextStyle(fontSize: iconSize),
                                    ),
                                  ),
                                  Column(
                                    mainAxisSize: MainAxisSize.min,
                                    children: [
                                      Text(
                                        title,
                                        textAlign: TextAlign.center,
                                        maxLines: 2,
                                        overflow: TextOverflow.ellipsis,
                                        style: TextStyle(
                                          color: Colors.white,
                                          fontSize: titleSize,
                                          fontWeight: FontWeight.bold,
                                          height: 1.12,
                                          letterSpacing: 0.2,
                                          shadows: const [
                                            Shadow(
                                              color: Colors.black38,
                                              blurRadius: 6,
                                            ),
                                          ],
                                        ),
                                      ),
                                      const SizedBox(height: 6),
                                      Text(
                                        description,
                                        textAlign: TextAlign.center,
                                        maxLines: compact ? 2 : 3,
                                        overflow: TextOverflow.ellipsis,
                                        style: TextStyle(
                                          color: Colors.white
                                              .withValues(alpha: 0.95),
                                          fontSize: bodySize,
                                          height: 1.25,
                                        ),
                                      ),
                                    ],
                                  ),
                                  Container(
                                    constraints:
                                        const BoxConstraints(minHeight: 42),
                                    padding: EdgeInsets.symmetric(
                                      horizontal: compact ? 16 : 22,
                                      vertical: compact ? 8 : 10,
                                    ),
                                    decoration: BoxDecoration(
                                      color: Colors.white,
                                      borderRadius: BorderRadius.circular(24),
                                      boxShadow: [
                                        BoxShadow(
                                          color: Colors.black
                                              .withValues(alpha: 0.25),
                                          blurRadius: 10,
                                          offset: const Offset(0, 4),
                                        ),
                                      ],
                                    ),
                                    child: Row(
                                      mainAxisSize: MainAxisSize.min,
                                      children: [
                                        Icon(Icons.play_arrow_rounded,
                                            color: color, size: 22),
                                        const SizedBox(width: 4),
                                        Text(
                                          'PLAY',
                                          style: TextStyle(
                                            color: color,
                                            fontWeight: FontWeight.bold,
                                            fontSize: compact ? 14 : 16,
                                            letterSpacing: 0.8,
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                                ],
                              ),
                            );
                          },
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        );
      },
    );
  }

  void _launchGame(BuildContext context, String gameType) {
    Navigator.push(
      context,
      ZoneEntryRoute(
        context: context,
        builder: (context) => GameScreen(gameType: gameType),
      ),
    );
  }
}

/// Game Screen with enhanced gameplay for each mini-game
class GameScreen extends StatefulWidget {
  final String gameType;

  const GameScreen({
    super.key,
    required this.gameType,
  });

  @override
  State<GameScreen> createState() => _GameScreenState();
}

class _GameScreenState extends State<GameScreen> with TickerProviderStateMixin {
  late AnimationController _gameController;
  late AnimationController _pulseController;
  late ScreenShakeController _shakeController;
  int score = 0;
  int timeRemaining = 30;
  bool gameOver = false;
  bool gameStarted = false;

  // Target Practice game state
  List<Offset> targets = [];
  final math.Random random = math.Random();

  // Memory Match game state
  List<String> memoryCards = [];
  List<int> flippedIndices = [];
  List<int> matchedIndices = [];

  // Speed Math game state
  int mathAnswer = 0;
  String mathQuestion = '';
  List<int> mathOptions = [];

  // Color Match game state
  String colorWord = '';
  Color wordColor = Colors.black;
  Color correctColor = Colors.black;
  List<Color> colorOptions = [];

  @override
  void initState() {
    super.initState();
    _shakeController = ScreenShakeController();
    _gameController = AnimationController(
      duration: const Duration(seconds: 30),
      vsync: this,
    );

    _pulseController = AnimationController(
      duration: const Duration(milliseconds: 600),
      vsync: this,
    );

    _gameController.addListener(_updateTimer);
    _initializeGame();
  }

  void _initializeGame() {
    switch (widget.gameType) {
      case 'target_practice':
        _generateTargets();
        break;
      case 'memory_match':
        _setupMemoryGame();
        break;
      case 'speed_round':
        _generateMathProblem();
        break;
      case 'color_splash':
        _generateColorChallenge();
        break;
    }
  }

  void _startGame() {
    setState(() {
      gameStarted = true;
    });
    _gameController.forward().then((_) {
      if (!mounted) return;
      _pulseController.stop();
      _pulseController.value = 0;
      setState(() => gameOver = true);
    });
  }

  void _updateTimer() {
    if (mounted) {
      final nextTimeRemaining = (30 * (1 - _gameController.value)).ceil();
      if (nextTimeRemaining <= 10 && !_pulseController.isAnimating) {
        _pulseController.repeat(reverse: true);
      } else if (nextTimeRemaining > 10 && _pulseController.isAnimating) {
        _pulseController.stop();
        _pulseController.value = 0;
      }
      setState(() {
        timeRemaining = nextTimeRemaining;
      });
    }
  }

  void _generateTargets() {
    targets.clear();
    for (int i = 0; i < 5; i++) {
      targets.add(Offset(
        random.nextDouble() * 0.8 + 0.1,
        random.nextDouble() * 0.6 + 0.2,
      ));
    }
  }

  void _setupMemoryGame() {
    const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
    memoryCards = [...emojis, ...emojis]..shuffle();
    flippedIndices.clear();
    matchedIndices.clear();
  }

  void _generateMathProblem() {
    final a = random.nextInt(10) + 1;
    final b = random.nextInt(10) + 1;
    final operations = ['+', '-', '×'];
    final op = operations[random.nextInt(operations.length)];

    switch (op) {
      case '+':
        mathAnswer = a + b;
        mathQuestion = '$a + $b = ?';
        break;
      case '-':
        mathAnswer = a - b;
        mathQuestion = '$a - $b = ?';
        break;
      case '×':
        mathAnswer = a * b;
        mathQuestion = '$a × $b = ?';
        break;
    }

    mathOptions = [
      mathAnswer,
      mathAnswer + random.nextInt(5) + 1,
      mathAnswer - random.nextInt(5) - 1,
    ]..shuffle();
  }

  void _generateColorChallenge() {
    const colors = [
      {'name': 'RED', 'color': Colors.red},
      {'name': 'BLUE', 'color': Colors.blue},
      {'name': 'GREEN', 'color': Colors.green},
      {'name': 'YELLOW', 'color': Colors.yellow},
      {'name': 'PURPLE', 'color': Colors.purple},
      {'name': 'ORANGE', 'color': Colors.orange},
    ];

    final wordData = colors[random.nextInt(colors.length)];
    final colorData = colors[random.nextInt(colors.length)];

    colorWord = wordData['name'] as String;
    wordColor = colorData['color'] as Color;
    correctColor = wordColor; // Match the COLOR not the word

    colorOptions = colors.map((c) => c['color'] as Color).toList()..shuffle();
    colorOptions = colorOptions.take(4).toList();
    if (!colorOptions.contains(correctColor)) {
      colorOptions[random.nextInt(4)] = correctColor;
    }
  }

  @override
  void dispose() {
    _gameController.dispose();
    _pulseController.dispose();
    super.dispose();
  }

  Color get _getGameColor {
    switch (widget.gameType) {
      case 'target_practice':
        return Colors.red;
      case 'memory_match':
        return Colors.deepPurple;
      case 'speed_round':
        return Colors.orange;
      case 'color_splash':
        return Colors.cyan;
      default:
        return Colors.purple;
    }
  }

  String get _gameTitle {
    switch (widget.gameType) {
      case 'target_practice':
        return '🎯 Target Practice';
      case 'memory_match':
        return '🧠 Memory Match';
      case 'speed_round':
        return '⏱️ Speed Math';
      case 'color_splash':
        return '🎨 Colour Match';
      default:
        return 'Mini Game';
    }
  }

  @override
  Widget build(BuildContext context) {
    if (!gameStarted) {
      return _buildCountdownScreen();
    }

    return Scaffold(
      backgroundColor: Colors.grey[100],
      body: ScreenShaker(
        controller: _shakeController,
        child: Column(
          children: [
            // Header with timer and score
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  colors: [_getGameColor, _getGameColor.withValues(alpha: 0.8)],
                ),
              ),
              child: SafeArea(
                child: Row(
                  children: [
                    IconButton(
                      tooltip: 'Close',
                      icon: const Icon(Icons.close, color: Colors.white),
                      onPressed: () => _showExitDialog(),
                    ),
                    Expanded(
                      child: Text(
                        _gameTitle,
                        textAlign: TextAlign.center,
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 22,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                    // Timer
                    AnimatedBuilder(
                      animation: _pulseController,
                      builder: (context, child) {
                        final scale = timeRemaining < 10
                            ? 1.0 + (_pulseController.value * 0.1)
                            : 1.0;
                        return Transform.scale(
                          scale: scale,
                          child: Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 14,
                              vertical: 8,
                            ),
                            decoration: BoxDecoration(
                              color: timeRemaining < 10
                                  ? Colors.red
                                  : Colors.white,
                              borderRadius: BorderRadius.circular(16),
                              boxShadow: [
                                BoxShadow(
                                  color: Colors.black.withValues(alpha: 0.2),
                                  blurRadius: 8,
                                ),
                              ],
                            ),
                            child: Text(
                              '$timeRemaining"',
                              style: TextStyle(
                                color: timeRemaining < 10
                                    ? Colors.white
                                    : _getGameColor,
                                fontWeight: FontWeight.bold,
                                fontSize: 18,
                              ),
                            ),
                          ),
                        );
                      },
                    ),
                  ],
                ),
              ),
            ),

            // Score display
            Container(
              padding: const EdgeInsets.symmetric(vertical: 16),
              color: Colors.white,
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Text(
                    'Score: ',
                    style: TextStyle(
                      fontSize: 20,
                      color: Colors.grey,
                    ),
                  ),
                  Text(
                    '$score',
                    style: TextStyle(
                      fontSize: 32,
                      fontWeight: FontWeight.bold,
                      color: _getGameColor,
                    ),
                  ),
                ],
              ),
            ),

            // Game content
            Expanded(
              child: gameOver ? _buildGameOver() : _buildGameContent(),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildCountdownScreen() {
    return Scaffold(
      body: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [_getGameColor, _getGameColor.withValues(alpha: 0.7)],
          ),
        ),
        child: SafeArea(
          child: Column(
            children: [
              Align(
                alignment: Alignment.topLeft,
                child: IconButton(
                  tooltip: 'Back',
                  icon: const Icon(Icons.arrow_back,
                      color: Colors.white, size: 28),
                  onPressed: () => Navigator.pop(context),
                ),
              ),
              Expanded(
                child: Center(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text(
                        _gameTitle,
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 36,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      const SizedBox(height: 40),
                      Container(
                        padding: const EdgeInsets.all(24),
                        decoration: BoxDecoration(
                          color: Colors.white.withValues(alpha: 0.2),
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Text(
                          _getGameInstructions(),
                          textAlign: TextAlign.center,
                          style: const TextStyle(
                            color: Colors.white,
                            fontSize: 18,
                            height: 1.5,
                          ),
                        ),
                      ),
                      const SizedBox(height: 60),
                      ElevatedButton(
                        onPressed: _startGame,
                        style: ElevatedButton.styleFrom(
                          backgroundColor: _getGameColor,
                          foregroundColor: InkTokens.on(_getGameColor),
                          padding: const EdgeInsets.symmetric(
                            horizontal: 48,
                            vertical: 20,
                          ),
                          shape: RoundedRectangleBorder(
                            side:
                                const BorderSide(color: Colors.white, width: 2),
                            borderRadius: BorderRadius.circular(30),
                          ),
                          elevation: 8,
                        ),
                        child: const Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Icon(Icons.play_arrow, size: 32),
                            SizedBox(width: 8),
                            Text(
                              'START',
                              style: TextStyle(
                                fontSize: 24,
                                fontWeight: FontWeight.bold,
                                letterSpacing: 1.5,
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  String _getGameInstructions() {
    switch (widget.gameType) {
      case 'target_practice':
        return 'Tap all the targets as fast as you can!\n\nYou have 30 seconds to hit as many targets as possible.';
      case 'memory_match':
        return 'Find all the matching pairs!\n\nTap cards to flip them and remember their positions.';
      case 'speed_round':
        return 'Solve maths problems quickly!\n\nChoose the correct answer before time runs out.';
      case 'color_splash':
        return 'Match the COLOUR of the word,\nnot the word itself!\n\nPay close attention!';
      default:
        return '';
    }
  }

  Widget _buildGameContent() {
    switch (widget.gameType) {
      case 'target_practice':
        return _buildTargetPractice();
      case 'memory_match':
        return _buildMemoryMatch();
      case 'speed_round':
        return _buildSpeedMath();
      case 'color_splash':
        return _buildColorMatch();
      default:
        return const Center(child: Text('Game not found'));
    }
  }

  Widget _buildTargetPractice() {
    return LayoutBuilder(
      builder: (context, constraints) {
        return Stack(
          children: targets.asMap().entries.map((entry) {
            final index = entry.key;
            final target = entry.value;
            return Positioned(
              left: target.dx * constraints.maxWidth - 40,
              top: target.dy * constraints.maxHeight - 40,
              child: GestureDetector(
                onTap: () {
                  setState(() {
                    score += 10;
                    targets.removeAt(index);
                    if (targets.length < 3) {
                      _generateTargets();
                    }
                  });
                },
                child: Container(
                  width: 80,
                  height: 80,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: RadialGradient(
                      colors: [Colors.red.shade400, Colors.red.shade700],
                    ),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.red.withValues(alpha: 0.5),
                        blurRadius: 20,
                      ),
                    ],
                  ),
                  child: const Center(
                    child: Text('🎯', style: TextStyle(fontSize: 40)),
                  ),
                ),
              ),
            );
          }).toList(),
        );
      },
    );
  }

  Widget _buildMemoryMatch() {
    return GridView.builder(
      padding: const EdgeInsets.all(16),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 4,
        mainAxisSpacing: 12,
        crossAxisSpacing: 12,
      ),
      itemCount: memoryCards.length,
      itemBuilder: (context, index) {
        final isFlipped = flippedIndices.contains(index);
        final isMatched = matchedIndices.contains(index);

        return GestureDetector(
          onTap: () => _handleMemoryCardTap(index),
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 300),
            decoration: BoxDecoration(
              color: isMatched
                  ? Colors.green.shade400
                  : isFlipped
                      ? Colors.white
                      : Colors.deepPurple,
              borderRadius: BorderRadius.circular(12),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.2),
                  blurRadius: 8,
                ),
              ],
            ),
            child: Center(
              child: Text(
                isFlipped || isMatched ? memoryCards[index] : '?',
                style: const TextStyle(fontSize: 32),
              ),
            ),
          ),
        );
      },
    );
  }

  void _handleMemoryCardTap(int index) {
    if (flippedIndices.length >= 2 ||
        matchedIndices.contains(index) ||
        flippedIndices.contains(index)) {
      return;
    }

    setState(() {
      flippedIndices.add(index);
    });

    if (flippedIndices.length == 2) {
      Timer(const Duration(milliseconds: 800), () {
        if (mounted) {
          final first = flippedIndices[0];
          final second = flippedIndices[1];

          if (memoryCards[first] == memoryCards[second]) {
            setState(() {
              matchedIndices.addAll([first, second]);
              flippedIndices.clear();
              score += 20;
            });
          } else {
            setState(() {
              flippedIndices.clear();
            });
          }
        }
      });
    }
  }

  Widget _buildSpeedMath() {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Container(
            padding: const EdgeInsets.all(32),
            margin: const EdgeInsets.symmetric(horizontal: 24),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(24),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.1),
                  blurRadius: 20,
                ),
              ],
            ),
            child: Text(
              mathQuestion,
              style: TextStyle(
                fontSize: 48,
                fontWeight: FontWeight.bold,
                color: _getGameColor,
              ),
            ),
          ),
          const SizedBox(height: 40),
          ...mathOptions.map((option) => Padding(
                padding:
                    const EdgeInsets.symmetric(horizontal: 40, vertical: 8),
                child: ElevatedButton(
                  onPressed: () => _checkMathAnswer(option),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: Colors.orange,
                    foregroundColor: InkTokens.on(Colors.orange),
                    minimumSize: const Size(double.infinity, 70),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16),
                    ),
                    elevation: 4,
                  ),
                  child: Text(
                    '$option',
                    style: const TextStyle(
                      fontSize: 28,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                ),
              )),
        ],
      ),
    );
  }

  void _checkMathAnswer(int answer) {
    if (answer == mathAnswer) {
      setState(() {
        score += 15;
        _generateMathProblem();
      });
    } else {
      setState(() {
        score = math.max(0, score - 5);
      });
      _shakeController.shake();
    }
  }

  Widget _buildColorMatch() {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Text(
            'What COLOUR is this word?',
            style: TextStyle(
              fontSize: 22,
              fontWeight: FontWeight.bold,
              color: Colors.grey,
            ),
          ),
          const SizedBox(height: 32),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 48, vertical: 24),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(24),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.1),
                  blurRadius: 20,
                ),
              ],
            ),
            child: Text(
              colorWord,
              style: TextStyle(
                fontSize: 56,
                fontWeight: FontWeight.bold,
                color: wordColor,
              ),
            ),
          ),
          const SizedBox(height: 48),
          Wrap(
            spacing: 16,
            runSpacing: 16,
            alignment: WrapAlignment.center,
            children: colorOptions
                .map((color) => GestureDetector(
                      onTap: () => _checkColorAnswer(color),
                      child: Container(
                        width: 80,
                        height: 80,
                        decoration: BoxDecoration(
                          color: color,
                          shape: BoxShape.circle,
                          boxShadow: [
                            BoxShadow(
                              color: color.withValues(alpha: 0.4),
                              blurRadius: 12,
                            ),
                          ],
                        ),
                      ),
                    ))
                .toList(),
          ),
        ],
      ),
    );
  }

  void _checkColorAnswer(Color color) {
    if (color == correctColor) {
      setState(() {
        score += 15;
        _generateColorChallenge();
      });
    } else {
      setState(() {
        score = math.max(0, score - 5);
      });
      _shakeController.shake();
    }
  }

  Widget _buildGameOver() {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Text(
            '🎉 Game Over!',
            style: TextStyle(
              fontSize: 40,
              fontWeight: FontWeight.bold,
            ),
          ),
          const SizedBox(height: 32),
          Container(
            padding: const EdgeInsets.all(32),
            margin: const EdgeInsets.symmetric(horizontal: 32),
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: [
                  _getGameColor.withValues(alpha: 0.2),
                  _getGameColor.withValues(alpha: 0.1)
                ],
              ),
              borderRadius: BorderRadius.circular(24),
            ),
            child: Column(
              children: [
                const Text(
                  'Final Score',
                  style: TextStyle(fontSize: 20, color: Colors.grey),
                ),
                const SizedBox(height: 12),
                Text(
                  '$score',
                  style: TextStyle(
                    fontSize: 72,
                    fontWeight: FontWeight.bold,
                    color: _getGameColor,
                  ),
                ),
                const SizedBox(height: 12),
                Text(
                  _getScoreMessage(),
                  style: TextStyle(
                    fontSize: 18,
                    color: _getGameColor,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 40),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              ElevatedButton.icon(
                onPressed: () => Navigator.pop(context),
                icon: const Icon(Icons.close),
                label: const Text('Exit'),
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.grey,
                  padding:
                      const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
                ),
              ),
              const SizedBox(width: 16),
              ElevatedButton.icon(
                onPressed: () {
                  Navigator.pushReplacement(
                    context,
                    ZoneEntryRoute(
                      context: context,
                      builder: (context) =>
                          GameScreen(gameType: widget.gameType),
                    ),
                  );
                },
                icon: const Icon(Icons.replay),
                label: const Text('Play Again'),
                style: ElevatedButton.styleFrom(
                  backgroundColor: _getGameColor,
                  padding:
                      const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  String _getScoreMessage() {
    if (score >= 200) return '⭐⭐⭐ Amazing!';
    if (score >= 150) return '⭐⭐ Great job!';
    if (score >= 100) return '⭐ Good work!';
    return 'Keep practising!';
  }

  void _showExitDialog() {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Exit Game?'),
        content: const Text('Your progress will be lost.'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          TextButton(
            onPressed: () {
              Navigator.pop(context);
              Navigator.pop(context);
            },
            child: const Text('Exit'),
          ),
        ],
      ),
    );
  }
}
