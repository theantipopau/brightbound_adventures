import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'dart:math' as math;
import 'package:brightbound_adventures/core/utils/boot_screen.dart';
import 'package:brightbound_adventures/ui/widgets/loading_screen.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';
import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/features/shop/wardrobe.dart';
import 'package:brightbound_adventures/features/world3d/hero_stage.dart';
import 'package:brightbound_adventures/ui/themes/index.dart';
import 'package:brightbound_adventures/ui/widgets/age_picker.dart';
import 'package:brightbound_adventures/ui/widgets/animated_character.dart';
import 'package:brightbound_adventures/ui/widgets/hero_sprite.dart';

class AvatarCreatorScreen extends StatefulWidget {
  const AvatarCreatorScreen({super.key});

  @override
  State<AvatarCreatorScreen> createState() => _AvatarCreatorScreenState();
}

class _AvatarCreatorScreenState extends State<AvatarCreatorScreen>
    with TickerProviderStateMixin {
  late TextEditingController _nameController;
  final FocusNode _nameFocusNode = FocusNode(debugLabel: 'avatar_name');
  late PageController _pageController;
  late AnimationController _backgroundController;
  final FocusNode _screenFocusNode = FocusNode(debugLabel: 'avatar_creator');
  bool _reduceMotion = false;

  String _selectedCharacter = 'bear';
  String _selectedColor = '#E8C4A0';
  String _selectedOutfit = 'outfit_adventure';

  /// Everything on the hero, with their face, voice and cheer.
  String _worn = '';
  int? _age;
  int _currentStep = 0;
  (String, int)? _act;
  bool _starting = false;
  String? _hoveredColor;

  final List<Map<String, dynamic>> _characters = [
    {
      'id': 'bear',
      'emoji': '🐻',
      'name': 'Benny Bear',
      'trait': 'Brave & Strong',
      'description': 'A friendly bear who loves to explore and help others!',
      'color': const Color(0xFF8B4513),
    },
    {
      'id': 'fox',
      'emoji': '🦊',
      'name': 'Fiona Fox',
      'trait': 'Clever & Quick',
      'description': 'A smart fox who solves puzzles with ease!',
      'color': const Color(0xFFFF6B35),
    },
    {
      'id': 'rabbit',
      'emoji': '🐰',
      'name': 'Ruby Rabbit',
      'trait': 'Kind & Fast',
      'description': 'A gentle rabbit who makes friends everywhere!',
      'color': const Color(0xFFE8B4D4),
    },
    {
      'id': 'deer',
      'emoji': '🦌',
      'name': 'Danny Deer',
      'trait': 'Wise & Gentle',
      'description': 'A thoughtful deer who loves learning new things!',
      'color': const Color(0xFFD2691E),
    },
    {
      'id': 'cat',
      'emoji': '🐱',
      'name': 'Cleo Cat',
      'trait': 'Curious & Agile',
      'description': 'A playful cat who loves mysteries and adventures!',
      'color': const Color(0xFFFF8C94),
    },
    {
      'id': 'penguin',
      'emoji': '🐧',
      'name': 'Pip Penguin',
      'trait': 'Friendly & Cool',
      'description': 'A cheerful penguin who makes everyone smile!',
      'color': const Color(0xFF4A90E2),
    },
    {
      'id': 'koala',
      'emoji': '🐨',
      'name': 'Kenny Koala',
      'trait': 'Calm & Smart',
      'description': 'A relaxed koala who thinks before acting!',
      'color': const Color(0xFF9E9E9E),
    },
    {
      'id': 'panda',
      'emoji': '🐼',
      'name': 'Penny Panda',
      'trait': 'Fun & Caring',
      'description': 'A sweet panda who loves helping friends!',
      'color': const Color(0xFF000000),
    },
    {
      'id': 'owl',
      'emoji': '🦉',
      'name': 'Olive Owl',
      'trait': 'Bright & Curious',
      'description': 'A wise owl who spots patterns and loves big ideas!',
      'color': const Color(0xFF8D6E63),
    },
    {
      'id': 'otter',
      'emoji': '🦦',
      'name': 'Ollie Otter',
      'trait': 'Playful & Bold',
      'description':
          'A splashy otter who turns learning into lively adventures!',
      'color': const Color(0xFFB87333),
    },
    {
      'id': 'wolf',
      'emoji': '🐺',
      'name': 'Willow Wolf',
      'trait': 'Focused & Fearless',
      'description':
          'A confident wolf who stays calm and tackles every challenge!',
      'color': const Color(0xFF607D8B),
    },
    {
      'id': 'tiger',
      'emoji': '🐯',
      'name': 'Tilly Tiger',
      'trait': 'Energetic & Brave',
      'description': 'A high-energy tiger who charges into every new lesson!',
      'color': const Color(0xFFFF8F00),
    },
    {
      'id': 'quokka',
      'emoji': 'Q',
      'name': 'Quinn Quokka',
      'trait': 'Cheerful & Curious',
      'description': 'A sunny quokka who helps every challenge feel possible!',
      'color': const Color(0xFFC98A5A),
    },
    {
      'id': 'platypus',
      'emoji': 'P',
      'name': 'Perry Platypus',
      'trait': 'Inventive & Calm',
      'description':
          'A clever platypus who loves experiments, patterns, and surprises!',
      'color': const Color(0xFF7B5E57),
    },
    {
      'id': 'turtle',
      'emoji': '🐢',
      'name': 'Tara Turtle',
      'trait': 'Patient & Steady',
      'description':
          'A thoughtful turtle who proves slow, careful thinking wins!',
      'color': const Color(0xFF2E7D32),
    },
    {
      'id': 'dragon',
      'emoji': '🐉',
      'name': 'Nova Dragon',
      'trait': 'Imaginative & Bold',
      'description':
          'A magical dragon who turns learning goals into epic quests!',
      'color': const Color(0xFF7E57C2),
    },
    {
      'id': 'kangaroo',
      'emoji': '🦘',
      'name': 'Kiki Kangaroo',
      'trait': 'Bouncy & Bold',
      'description':
          'A leaping kangaroo with a joey who comes along for the ride!',
      'color': const Color(0xFFB5713F),
    },
    {
      'id': 'echidna',
      'emoji': 'E',
      'name': 'Eddie Echidna',
      'trait': 'Careful & Clever',
      'description': 'A prickly echidna who digs until the answer turns up!',
      'color': const Color(0xFF6B4A35),
    },
    {
      'id': 'wombat',
      'emoji': 'W',
      'name': 'Wanda Wombat',
      'trait': 'Sturdy & Steady',
      'description': 'A sturdy wombat who never gives up on a tricky problem!',
      'color': const Color(0xFF8A756B),
    },
    {
      'id': 'kookaburra',
      'emoji': 'K',
      'name': 'Koa Kookaburra',
      'trait': 'Cheeky & Bright',
      'description':
          'A laughing kookaburra who finds the fun in every question!',
      'color': const Color(0xFF7A5638),
    },
    {
      'id': 'cockatoo',
      'emoji': 'C',
      'name': 'Coco Cockatoo',
      'trait': 'Chatty & Proud',
      'description': 'A chatty cockatoo who loves to share a good idea!',
      'color': const Color(0xFFC9950C),
    },
    {
      'id': 'devil',
      'emoji': 'T',
      'name': 'Tassie Devil',
      'trait': 'Loud & Loyal',
      'description':
          'A small devil with a big voice who sticks by their friends!',
      'color': const Color(0xFF3A3438),
    },
    {
      'id': 'lizard',
      'emoji': '🦎',
      'name': 'Frankie Frill-neck',
      'trait': 'Showy & Swift',
      'description':
          'A frill-necked lizard who makes a grand entrance everywhere!',
      'color': const Color(0xFFB07A3A),
    },
    {
      'id': 'emu',
      'emoji': 'M',
      'name': 'Emmy Emu',
      'trait': 'Fast & Funny',
      'description': 'A speedy emu who always runs towards a new idea!',
      'color': const Color(0xFF6A5145),
    },
  ];

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) => hideBootScreen());
    _nameController = TextEditingController();
    _pageController = PageController();

    _backgroundController = AnimationController(
      duration: const Duration(seconds: 20),
      vsync: this,
    )..repeat();

    _selectedColor =
        CosmeticsLibrary.getSkinColorsForCharacter(_selectedCharacter)[0];
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final reduceMotion = MediaQuery.of(context).disableAnimations;
    if (_reduceMotion == reduceMotion) return;
    _reduceMotion = reduceMotion;
    if (_reduceMotion) {
      _backgroundController
        ..stop()
        ..value = 0;
    } else {
      _backgroundController.repeat();
    }
  }

  @override
  void dispose() {
    _nameController.dispose();
    _nameFocusNode.dispose();
    _pageController.dispose();
    _backgroundController.dispose();
    _screenFocusNode.dispose();
    super.dispose();
  }

  int get _selectedCharacterIndex =>
      _characters.indexWhere((c) => c['id'] == _selectedCharacter);

  String get _trimmedName => _nameController.text.trim();

  bool get _hasBow => _worn.split(',').contains('acc_bow');

  bool get _hasValidName => _trimmedName.length >= 2;

  void _perform(String what) => _act = (what, (_act?.$2 ?? 0) + 1);

  void _selectCharacterAt(int index) {
    final wrappedIndex = (index + _characters.length) % _characters.length;
    final character = _characters[wrappedIndex];
    setState(() {
      _selectedCharacter = character['id'];
      _selectedColor =
          CosmeticsLibrary.getSkinColorsForCharacter(character['id'])[0];
      _perform('cheer');
    });
    HapticFeedback.selectionClick();
  }

  void _selectRelativeColor(int direction) {
    final colors =
        CosmeticsLibrary.getSkinColorsForCharacter(_selectedCharacter);
    final index = colors.indexOf(_selectedColor);
    final nextIndex = (index + direction + colors.length) % colors.length;
    setState(() => _selectedColor = colors[nextIndex]);
    HapticFeedback.selectionClick();
  }

  void _handleKeyEvent(KeyEvent event) {
    if (event is! KeyDownEvent) return;

    final key = event.logicalKey;
    // Enter on a focused button presses that button, and nothing else.
    if (!_screenFocusNode.hasPrimaryFocus && key != LogicalKeyboardKey.escape) {
      return;
    }
    if (key == LogicalKeyboardKey.escape) {
      _previousStep();
      return;
    }

    if (_currentStep == 1) {
      if (key == LogicalKeyboardKey.arrowLeft) {
        _selectCharacterAt(_selectedCharacterIndex - 1);
      } else if (key == LogicalKeyboardKey.arrowRight) {
        _selectCharacterAt(_selectedCharacterIndex + 1);
      } else if (key == LogicalKeyboardKey.arrowUp) {
        _selectCharacterAt(_selectedCharacterIndex - 2);
      } else if (key == LogicalKeyboardKey.arrowDown) {
        _selectCharacterAt(_selectedCharacterIndex + 2);
      } else if (key == LogicalKeyboardKey.enter ||
          key == LogicalKeyboardKey.space) {
        _nextStep();
      }
    } else if (_currentStep == 2) {
      if (key == LogicalKeyboardKey.arrowLeft) {
        _selectRelativeColor(-1);
      } else if (key == LogicalKeyboardKey.arrowRight) {
        _selectRelativeColor(1);
      } else if (key == LogicalKeyboardKey.enter ||
          key == LogicalKeyboardKey.space) {
        _nextStep();
      }
    } else if (_currentStep == 3 &&
        (key == LogicalKeyboardKey.enter || key == LogicalKeyboardKey.space)) {
      _createAvatar();
    }
  }

  Future<void> _createAvatar() async {
    if (_starting) return;
    if (!_hasValidName) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: const Row(
            children: [
              Icon(Icons.warning, color: Colors.white),
              SizedBox(width: 8),
              Text('Please enter at least 2 letters.'),
            ],
          ),
          // Navy, not the bright tertiary cyan: the default SnackBar text
          // is near-white, which measured ~1.6:1 on cyan.
          backgroundColor: AppColors.textPrimary,
          behavior: SnackBarBehavior.floating,
          shape:
              RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
        ),
      );
      return;
    }

    _starting = true;
    try {
      final levels = context.read<AdaptiveDifficultyService>();
      await levels.setAge(_age!);
      if (!mounted) return;
      await context.read<AvatarProvider>().createAvatar(
            name: _trimmedName,
            baseCharacter: _selectedCharacter,
            skinColor: _selectedColor,
            outfitId: _selectedOutfit,
            accessoryId: _worn,
          );

      if (!mounted) return;
      if (kIsWeb) {
        // A cheer, one loading screen, then the world, where the hero can move.
        setState(() => _perform('cheer'));
        await Future<void>.delayed(const Duration(milliseconds: 900));
        if (!mounted) return;
        showBootScreen();
        Navigator.of(context).pushReplacementNamed('/world-map');
      } else {
        await _showCelebration();
      }
    } catch (e) {
      _starting = false;
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Error: $e')),
        );
      }
    }
  }

  Future<void> _showCelebration() async {
    await showDialog(
      context: context,
      barrierDismissible: false,
      builder: (context) => _CelebrationDialog(
        character: _selectedCharacter,
        skinColor: _selectedColor,
        outfitId: _selectedOutfit,
        accessoryId: _worn,
        name: _trimmedName,
        onComplete: () {
          Navigator.of(context).pop();
          Navigator.of(context).pushReplacementNamed('/world-entry');
        },
      ),
    );
  }

  void _nextStep() {
    if (_currentStep == 0 && (!_hasValidName || _age == null)) {
      ScaffoldMessenger.of(context).clearSnackBars();
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          // Above the Continue button, which the child needs next.
          margin: const EdgeInsets.fromLTRB(16, 0, 16, 72),
          content: Text(_hasValidName
              ? 'Please pick your age first.'
              : 'Please enter at least 2 letters first.'),
          backgroundColor: AppColors.textPrimary,
          behavior: SnackBarBehavior.floating,
        ),
      );
      return;
    }

    if (_currentStep < 3) {
      setState(() => _currentStep++);
      _screenFocusNode.requestFocus();
      if (_reduceMotion) {
        _pageController.jumpToPage(_currentStep);
      } else {
        _pageController.animateToPage(
          _currentStep,
          duration: const Duration(milliseconds: 360),
          curve: Curves.easeOutCubic,
        );
      }
    }
  }

  void _previousStep() {
    if (_currentStep > 0) {
      setState(() => _currentStep--);
      _screenFocusNode.requestFocus();
      if (_reduceMotion) {
        _pageController.jumpToPage(_currentStep);
      } else {
        _pageController.animateToPage(
          _currentStep,
          duration: const Duration(milliseconds: 360),
          curve: Curves.easeOutCubic,
        );
      }
    }
  }

  void _randomizeLook() {
    final random = math.Random();
    final character = _characters[random.nextInt(_characters.length)];
    final characterId = character['id'] as String;
    final colors = CosmeticsLibrary.getSkinColorsForCharacter(characterId);
    final starterOutfits =
        CosmeticsLibrary.defaultOutfits.where((outfit) => outfit.isUnlocked);
    final outfitPool = starterOutfits.isEmpty
        ? CosmeticsLibrary.defaultOutfits
        : starterOutfits.toList();

    setState(() {
      for (final kind in ShopCategory.values.where((k) => k.isTrait)) {
        final all = ShopDatabase.getByCategory(kind);
        _worn = ShopDatabase.dress(_worn, all[random.nextInt(all.length)],
            on: true);
      }
      _selectedCharacter = characterId;
      _selectedColor = colors[random.nextInt(colors.length)];
      _selectedOutfit = outfitPool[random.nextInt(outfitPool.length)].id;
      _perform('cheer');
    });
    HapticFeedback.selectionClick();
  }

  @override
  Widget build(BuildContext context) {
    final mediaQuery = MediaQuery.of(context);
    final screenHeight = mediaQuery.size.height;
    final screenWidth = mediaQuery.size.width;
    final isSmallScreen = screenHeight < 700 || screenWidth < 560;
    final horizontalInset = screenWidth < 680 ? 0.0 : 24.0;
    final verticalInset = screenHeight < 760 ? 0.0 : 18.0;
    final isWide = screenWidth >= 900 && screenHeight >= 600;
    final sliver = _currentStep == 0 && screenHeight < 760;

    return KeyboardListener(
      focusNode: _screenFocusNode,
      autofocus: true,
      onKeyEvent: _handleKeyEvent,
      child: Scaffold(
        body: Stack(
          children: [
            Positioned.fill(
              child: AnimatedBuilder(
                animation: _backgroundController,
                builder: (context, _) => CustomPaint(
                  painter: SkyPainter(
                    _reduceMotion ? 0 : _backgroundController.value,
                  ),
                ),
              ),
            ),

            // Main content
            SafeArea(
              child: Center(
                child: Padding(
                  padding: EdgeInsets.symmetric(
                    horizontal: horizontalInset,
                    vertical: verticalInset,
                  ),
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 1120),
                    child: Column(
                      children: [
                        _buildAppBar(isSmallScreen: isSmallScreen),
                        _buildProgressBar(),
                        // On a phone the name and age need the room. A sliver
                        // is kept, so the 3D hero is ready for step two.
                        if (!isWide)
                          SizedBox(
                            height: sliver
                                ? 1
                                : (screenHeight * 0.29).clamp(150.0, 300.0),
                            child: _buildStage(margin: sliver ? 0 : 8),
                          ),
                        Expanded(
                          child: Row(
                            children: [
                              if (isWide) Expanded(child: _buildStage()),
                              Expanded(
                                flex: 2,
                                child: Card(
                                  margin: EdgeInsets.all(isWide ? 16 : 8),
                                  elevation: 6,
                                  clipBehavior: Clip.antiAlias,
                                  shape: RoundedRectangleBorder(
                                    borderRadius: BorderRadius.circular(28),
                                  ),
                                  child: PageView(
                                    controller: _pageController,
                                    physics:
                                        const NeverScrollableScrollPhysics(),
                                    children: [
                                      _buildWelcomeStep(),
                                      _buildCharacterStep(),
                                      _buildColorStep(),
                                      _buildPersonalityStep(),
                                    ],
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                        _buildNavigationButtons(context,
                            isCompact: isSmallScreen),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Color _getStepColor(int step) {
    switch (step) {
      case 0:
        return AppColors.primary;
      case 1:
        return AppColors.secondary;
      case 2:
        return AppColors.tertiary;
      case 3:
        return AppColors.success;
      default:
        return AppColors.primary;
    }
  }

  /// Ink for glyphs drawn ON a step colour (see [InkTokens.on]):
  /// white below luminance 0.179, black above it — the old pinned white
  /// failed on cyan (≈1.6:1) and green (≈2.0:1) steps.
  Color _stepInk(Color bg) => InkTokens.on(bg);

  /// Ink for a step colour drawn ON the white header/nav surfaces:
  /// keeps the dark steps (purple) themed, falls back to the semantic
  /// secondary ink when the step colour is too bright to read (pink,
  /// cyan, green measured 1.6–3.3:1 on white).
  Color _stepLabelInk(Color fg) =>
      fg.computeLuminance() <= 0.183 ? fg : AppColors.textSecondary;

  Widget _buildAppBar({bool isSmallScreen = false}) {
    final titles = [
      '👋 Welcome!',
      '🎭 Choose Your Hero',
      '🎨 Pick Your Style',
      '😄 Bring Them to Life'
    ];

    // A phone browser leaves little height, and the step matters more.
    if (MediaQuery.sizeOf(context).height < 700) {
      return Padding(
        padding: const EdgeInsets.fromLTRB(20, 8, 20, 6),
        child: Text(
          'Step ${_currentStep + 1} of 4: '
          '${titles[_currentStep].split(' ').skip(1).join(' ')}',
          style: Theme.of(context)
              .textTheme
              .titleMedium
              ?.copyWith(fontWeight: FontWeight.bold),
        ),
      );
    }

    return Container(
      padding: EdgeInsets.all(isSmallScreen ? 12 : 20),
      child: Row(
        children: [
          Container(
            padding: EdgeInsets.all(isSmallScreen ? 8 : 12),
            decoration: BoxDecoration(
              color: Colors.white,
              shape: BoxShape.circle,
            ),
            child: Text(
              titles[_currentStep].split(' ')[0],
              style: TextStyle(fontSize: isSmallScreen ? 20 : 28),
            ),
          ),
          SizedBox(width: isSmallScreen ? 12 : 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  'Step ${_currentStep + 1} of 4',
                  style: TextStyle(
                    color: AppColors.textPrimary,
                    fontSize: isSmallScreen ? 12 : 14,
                    fontWeight: FontWeight.w600,
                    letterSpacing: 0.5,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  titles[_currentStep].split(' ').skip(1).join(' '),
                  style: Theme.of(context).textTheme.titleLarge?.copyWith(
                        fontWeight: FontWeight.bold,
                        fontSize: isSmallScreen ? 16 : 22,
                      ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildProgressBar() {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 20),
      child: Row(
        children: List.generate(4, (index) {
          final isActive = index <= _currentStep;
          final isCompleted = index < _currentStep;

          return Flexible(
            flex: index < 3 ? 1 : 0,
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                AnimatedContainer(
                  duration: const Duration(milliseconds: 300),
                  width: 36,
                  height: 36,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color:
                        isActive ? _getStepColor(index) : Colors.grey.shade300,
                    boxShadow: isActive
                        ? [
                            BoxShadow(
                              color:
                                  _getStepColor(index).withValues(alpha: 0.4),
                              blurRadius: 8,
                              spreadRadius: 2,
                            ),
                          ]
                        : null,
                  ),
                  child: Center(
                    child: isCompleted
                        ? Icon(
                            Icons.check,
                            color: _stepInk(_getStepColor(index)),
                            size: 20,
                          )
                        : Text(
                            '${index + 1}',
                            style: TextStyle(
                              color: isActive
                                  ? _stepInk(_getStepColor(index))
                                  : AppColors.textPrimary,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                  ),
                ),
                if (index < 3)
                  Expanded(
                    child: AnimatedContainer(
                      duration: const Duration(milliseconds: 300),
                      height: 4,
                      margin: const EdgeInsets.symmetric(horizontal: 4),
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(2),
                        color: index < _currentStep
                            ? _getStepColor(index)
                            : Colors.grey.shade300,
                      ),
                    ),
                  ),
              ],
            ),
          );
        }),
      ),
    );
  }

  /// The hero, wearing every choice as it is made.
  Widget _buildStage({double margin = 8}) {
    final hero = _characters[_selectedCharacterIndex];
    final name = _hasValidName ? _trimmedName : hero['name'] as String;
    return Padding(
      padding: EdgeInsets.fromLTRB(margin, margin, margin, 0),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(28),
        child: LayoutBuilder(
          builder: (context, box) => Stack(
            fit: StackFit.expand,
            children: [
              Semantics(
                image: true,
                label: 'Your hero $name, ${hero['trait']}. '
                    'Drag to turn them. Tap for a cheer.',
                child: HeroStage(
                  character: _selectedCharacter,
                  skinColor: _selectedColor,
                  outfitId: _selectedOutfit,
                  worn: _worn,
                  act: _act,
                ),
              ),
              if (box.maxHeight > 100) ...[
                Positioned(
                  left: 10,
                  top: 10,
                  right: 74,
                  child: Align(
                    alignment: Alignment.topLeft,
                    child: DecoratedBox(
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(16),
                      ),
                      child: Padding(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 12, vertical: 6),
                        child: Text(
                          name,
                          style:
                              Theme.of(context).textTheme.titleMedium?.copyWith(
                                    fontWeight: FontWeight.bold,
                                    color: AppColors.textPrimary,
                                  ),
                        ),
                      ),
                    ),
                  ),
                ),
                Positioned(
                  right: 10,
                  top: 10,
                  child: IconButton.filled(
                    tooltip: 'Surprise me',
                    onPressed: _randomizeLook,
                    icon: const Icon(Icons.casino_rounded),
                    style: IconButton.styleFrom(
                      backgroundColor: Colors.white,
                      foregroundColor: AppColors.textPrimary,
                      minimumSize: const Size(48, 48),
                    ),
                  ),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildWelcomeStep() {
    return LayoutBuilder(
      builder: (context, constraints) {
        final isCompact = constraints.maxHeight < 600;
        final isTinyScreen = constraints.maxHeight < 500; // Very small phones
        final trimmedName = _nameController.text.trim();
        final nameLength = trimmedName.length;
        final hasValidName = nameLength >= 2;
        final semantic = context.semanticColors;

        return SingleChildScrollView(
          padding: EdgeInsets.all(isTinyScreen ? 12 : (isCompact ? 16 : 24)),
          child: Column(
            children: [
              SizedBox(height: isTinyScreen ? 4 : (isCompact ? 10 : 20)),
              SizedBox(height: isTinyScreen ? 8 : (isCompact ? 12 : 24)),

              ShaderMask(
                // Deepened ramp (primaryDark start): raw primary-pink read
                // ≈2.7:1 on the light step tint, just under the 3:1 large-
                // text bar — the ramp keeps its pink→purple character while
                // both ends now clear it (pinned in contrast_audit_test).
                shaderCallback: (bounds) => const LinearGradient(
                  colors: [AppColors.primaryDark, AppColors.secondary],
                ).createShader(bounds),
                child: Text(
                  'Welcome, Adventurer!',
                  style: TextStyle(
                    fontSize: isTinyScreen ? 20 : (isCompact ? 24 : 32),
                    fontWeight: FontWeight.bold,
                    color: Colors.white,
                  ),
                  textAlign: TextAlign.center,
                ),
              ),
              if (!isTinyScreen) ...[
                SizedBox(height: isCompact ? 8 : 12),
                Text(
                  'Your learning journey begins here.\nFirst, tell us about you!',
                  style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                        color: AppColors.textSecondary,
                        height: 1.4,
                        fontSize: isCompact ? 14 : 16,
                      ),
                  textAlign: TextAlign.center,
                ),
              ],
              SizedBox(height: isTinyScreen ? 12 : (isCompact ? 20 : 40)),

              // Name input
              TextField(
                controller: _nameController,
                textAlign: TextAlign.center,
                maxLength: 16,
                buildCounter: (
                  context, {
                  required int currentLength,
                  required bool isFocused,
                  required int? maxLength,
                }) {
                  return const SizedBox.shrink();
                },
                style: TextStyle(
                  fontSize: isTinyScreen ? 18 : (isCompact ? 20 : 24),
                  fontWeight: FontWeight.bold,
                  color: semantic.textPrimary,
                ),
                focusNode: _nameFocusNode,
                autofocus: _currentStep == 0,
                textCapitalization: TextCapitalization.words,
                keyboardType: TextInputType.name,
                textInputAction: TextInputAction.next,
                decoration: InputDecoration(
                  labelText: 'Adventurer name',
                  labelStyle: TextStyle(
                    color: semantic.textSecondary,
                    fontWeight: FontWeight.w700,
                  ),
                  floatingLabelStyle: TextStyle(
                    color: semantic.textPrimary,
                    fontWeight: FontWeight.w800,
                  ),
                  hintText: 'Type your name...',
                  hintStyle: TextStyle(
                    color: semantic.textHint,
                    fontWeight: FontWeight.normal,
                  ),
                  // No local filled/fillColor: this previously hard-coded
                  // Colors.white regardless of theme, so in dark mode the
                  // field showed a bright white box with near-white text
                  // on top of it (Theme.of(context).inputDecorationTheme
                  // already has a correct fillColor for both light and
                  // dark — inherit it instead of overriding it).
                  prefixIcon: Padding(
                    padding: const EdgeInsets.only(left: 16),
                    child: Text('✨',
                        style: TextStyle(
                            fontSize:
                                isTinyScreen ? 18 : (isCompact ? 20 : 24))),
                  ),
                  suffixIcon: _trimmedName.isEmpty
                      ? const Icon(Icons.auto_awesome_rounded)
                      : IconButton(
                          tooltip: 'Clear name',
                          onPressed: () {
                            _nameController.clear();
                            setState(() {});
                            _nameFocusNode.requestFocus();
                          },
                          icon: const Icon(Icons.clear_rounded),
                        ),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(20),
                    borderSide: BorderSide.none,
                  ),
                  enabledBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(20),
                    borderSide: BorderSide(
                        color: AppColors.primary.withValues(alpha: 0.3),
                        width: 2),
                  ),
                  focusedBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(20),
                    borderSide:
                        const BorderSide(color: AppColors.primary, width: 3),
                  ),
                  helperText: hasValidName ? '✅ Ready!' : '2 to 16 letters',
                  helperStyle: TextStyle(
                    color: semantic.textSecondary,
                    fontWeight: FontWeight.w600,
                  ),
                  contentPadding: EdgeInsets.symmetric(
                      vertical: isCompact ? 16 : 20, horizontal: 24),
                ),
                onChanged: (_) => setState(() {}),
                onSubmitted: (_) => _nextStep(),
                onTapOutside: (_) => _nameFocusNode.unfocus(),
              ),
              SizedBox(height: isCompact ? 16 : 24),
              Text(
                'How old are you?',
                style: Theme.of(context)
                    .textTheme
                    .titleLarge
                    ?.copyWith(fontWeight: FontWeight.bold),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: AppSpacing.sm),
              AgePicker(
                age: _age,
                onChanged: (age) => setState(() => _age = age),
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildCharacterStep() {
    return GridView.builder(
      padding: const EdgeInsets.all(12),
      gridDelegate: SliverGridDelegateWithMaxCrossAxisExtent(
        maxCrossAxisExtent: 120,
        mainAxisExtent: 92 + MediaQuery.textScalerOf(context).scale(38),
        crossAxisSpacing: 10,
        mainAxisSpacing: 10,
      ),
      itemCount: _characters.length,
      itemBuilder: (context, index) {
        final hero = _characters[index];
        final selected = _selectedCharacter == hero['id'];
        final color = hero['color'] as Color;
        return Semantics(
          button: true,
          selected: selected,
          excludeSemantics: true,
          onTap: () => _selectCharacterAt(index),
          label: '${hero['name']}, ${hero['trait']}. ${hero['description']}',
          child: Material(
            color:
                selected ? Color.lerp(Colors.white, color, 0.16) : Colors.white,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(20),
              side: BorderSide(
                color: selected ? color : Colors.grey.shade300,
                width: selected ? 4 : 2,
              ),
            ),
            clipBehavior: Clip.antiAlias,
            child: InkWell(
              onTap: () => _selectCharacterAt(index),
              child: Stack(
                children: [
                  Padding(
                    padding: const EdgeInsets.fromLTRB(4, 6, 4, 4),
                    child: Column(
                      children: [
                        SizedBox(
                          height: 80,
                          child: HeroSprite(character: hero['id'], size: 80),
                        ),
                        Expanded(
                          child: Center(
                            child: Text(
                              hero['name'],
                              style: const TextStyle(
                                fontSize: 13,
                                height: 1.15,
                                fontWeight: FontWeight.bold,
                                color: AppColors.textPrimary,
                              ),
                              textAlign: TextAlign.center,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                  if (selected)
                    Positioned(
                      top: 6,
                      right: 6,
                      child: CircleAvatar(
                        radius: 13,
                        backgroundColor: color,
                        child: Icon(Icons.check,
                            color: InkTokens.on(color), size: 18),
                      ),
                    ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }

  Widget _buildColorStep() {
    final colors =
        CosmeticsLibrary.getSkinColorsForCharacter(_selectedCharacter);

    return LayoutBuilder(
      builder: (context, constraints) {
        final isCompact = constraints.maxHeight < 600;
        final isTiny = constraints.maxHeight < 500;

        return SingleChildScrollView(
          child: ConstrainedBox(
            constraints: BoxConstraints(minHeight: constraints.maxHeight),
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  if (!isTiny)
                    Text(
                      'Pick Your Style! 🎨',
                      style:
                          Theme.of(context).textTheme.headlineSmall?.copyWith(
                                fontWeight: FontWeight.bold,
                                fontSize: isTiny ? 18 : (isCompact ? 20 : 24),
                              ),
                    ),
                  SizedBox(height: isTiny ? 4 : 8),
                  Text(
                    'Choose a colour for your $_selectedCharacter',
                    style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                          color: AppColors.textSecondary,
                          fontSize: isTiny ? 12 : (isCompact ? 13 : 14),
                        ),
                  ),
                  if (!isTiny) ...[
                    const SizedBox(height: 6),
                    Text(
                      'Arrow keys switch colours. Tap or click any swatch.',
                      style: Theme.of(context).textTheme.bodySmall?.copyWith(
                            color: AppColors.textSecondary,
                            fontWeight: FontWeight.w700,
                          ),
                    ),
                  ],
                  SizedBox(height: isTiny ? 16 : (isCompact ? 20 : 32)),

                  // Color options
                  Wrap(
                    spacing: isCompact ? 8 : 16,
                    runSpacing: isCompact ? 12 : 16,
                    alignment: WrapAlignment.center,
                    children: colors.map((color) {
                      final isSelected = _selectedColor == color;
                      final isHovered = _hoveredColor == color;
                      final colorValue = Color(
                          int.parse('0xFF${color.replaceFirst('#', '')}'));

                      return Semantics(
                        button: true,
                        selected: isSelected,
                        label:
                            'Hero colour ${colors.indexOf(color) + 1} of ${colors.length}',
                        hint: 'Use left and right arrows to change colours.',
                        child: Material(
                          color: Colors.transparent,
                          shape: const CircleBorder(),
                          clipBehavior: Clip.antiAlias,
                          child: InkWell(
                            customBorder: const CircleBorder(),
                            onHover: (hovering) {
                              setState(() {
                                _hoveredColor = hovering ? color : null;
                              });
                            },
                            onTap: () {
                              setState(() => _selectedColor = color);
                              HapticFeedback.selectionClick();
                            },
                            child: AnimatedContainer(
                              duration: const Duration(milliseconds: 200),
                              width: isCompact
                                  ? (isHovered ? 56 : 50)
                                  : (isHovered ? 76 : 70),
                              height: isCompact
                                  ? (isHovered ? 56 : 50)
                                  : (isHovered ? 76 : 70),
                              decoration: BoxDecoration(
                                gradient: RadialGradient(
                                  colors: [
                                    colorValue.withValues(alpha: 0.78),
                                    colorValue,
                                  ],
                                ),
                                shape: BoxShape.circle,
                                border: Border.all(
                                  color: isSelected
                                      ? AppColors.tertiary
                                      : Colors.white,
                                  width: isSelected ? 4 : 3,
                                ),
                                boxShadow: [
                                  BoxShadow(
                                    color: colorValue.withValues(
                                        alpha: isSelected
                                            ? 0.5
                                            : (isHovered ? 0.4 : 0.3)),
                                    blurRadius:
                                        isSelected ? 12 : (isHovered ? 11 : 8),
                                    spreadRadius:
                                        isSelected ? 3 : (isHovered ? 1 : 0),
                                  ),
                                ],
                              ),
                              child: isSelected
                                  ? Icon(Icons.check,
                                      color: InkTokens.on(colorValue),
                                      size: isCompact ? 24 : 32)
                                  : null,
                            ),
                          ),
                        ),
                      );
                    }).toList(),
                  ),

                  SizedBox(height: isTiny ? 10 : 16),
                  _buildOutfitSelector(isCompact: isCompact),
                  if (!isTiny) ...[
                    const SizedBox(height: 10),
                    _buildUnlockPreview(isCompact: isCompact),
                  ],
                ],
              ),
            ),
          ),
        );
      },
    );
  }

  Widget _buildOutfitSelector({required bool isCompact}) {
    final starterOutfits =
        CosmeticsLibrary.defaultOutfits.where((outfit) => outfit.isUnlocked);

    return Padding(
      padding: EdgeInsets.symmetric(horizontal: isCompact ? 12 : 24),
      child: Wrap(
        alignment: WrapAlignment.center,
        spacing: 10,
        runSpacing: 10,
        children: starterOutfits.map<Widget>((outfit) {
          final isSelected = _selectedOutfit == outfit.id;
          final outfitColor =
              Color(int.parse('0xFF${outfit.color.replaceFirst('#', '')}'));

          return Semantics(
            button: true,
            selected: isSelected,
            label: '${outfit.name}. ${outfit.description}',
            child: Material(
              color: Colors.transparent,
              borderRadius: BorderRadius.circular(18),
              clipBehavior: Clip.antiAlias,
              child: InkWell(
                onTap: () {
                  setState(() => _selectedOutfit = outfit.id);
                  HapticFeedback.selectionClick();
                },
                child: AnimatedContainer(
                  duration: const Duration(milliseconds: 180),
                  constraints: const BoxConstraints(minHeight: 48),
                  padding: EdgeInsets.symmetric(
                    horizontal: isCompact ? 12 : 16,
                    vertical: isCompact ? 8 : 10,
                  ),
                  decoration: BoxDecoration(
                    color: isSelected
                        ? outfitColor.withValues(alpha: 0.16)
                        : Colors.white.withValues(alpha: 0.82),
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(
                      color: isSelected
                          ? outfitColor
                          : AppColors.divider.withValues(alpha: 0.8),
                      width: isSelected ? 2.5 : 1.2,
                    ),
                    boxShadow: isSelected
                        ? [
                            BoxShadow(
                              color: outfitColor.withValues(alpha: 0.25),
                              blurRadius: 12,
                              offset: const Offset(0, 4),
                            ),
                          ]
                        : null,
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Container(
                        width: 18,
                        height: 18,
                        decoration: BoxDecoration(
                          color: outfitColor,
                          shape: BoxShape.circle,
                          border: Border.all(color: Colors.white, width: 2),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Flexible(
                          child: Text(
                        outfit.name,
                        style: TextStyle(
                          color: AppColors.textPrimary,
                          fontWeight:
                              isSelected ? FontWeight.w800 : FontWeight.w600,
                          fontSize: isCompact ? 12 : 13,
                        ),
                      )),
                      if (isSelected) ...[
                        const SizedBox(width: 6),
                        const Icon(Icons.check_circle,
                            size: 16, color: AppColors.textPrimary),
                      ],
                    ],
                  ),
                ),
              ),
            ),
          );
        }).followedBy([
          FilterChip(
            label: const Text('Bow'),
            avatar: _hasBow ? null : const Text('🎀'),
            selected: _hasBow,
            materialTapTargetSize: MaterialTapTargetSize.padded,
            onSelected: (on) {
              setState(() => _worn = ShopDatabase.dress(
                  _worn, ShopDatabase.find('acc_bow')!,
                  on: on));
              HapticFeedback.selectionClick();
            },
          ),
        ]).toList(),
      ),
    );
  }

  Widget _buildUnlockPreview({required bool isCompact}) {
    final soon = ShopDatabase.earned(Challenge.level, 1, 999)
      ..sort((a, b) => a.need!.$2.compareTo(b.need!.$2));

    return SizedBox(
      height: isCompact ? 58 : 68,
      child: ListView(
        scrollDirection: Axis.horizontal,
        padding: EdgeInsets.symmetric(horizontal: isCompact ? 12 : 24),
        children: [
          _buildUnlockChip(
            icon: Icons.lock_open_rounded,
            title: 'Starter styles unlocked',
            subtitle: '3 outfits ready now',
            color: AppColors.success,
            isCompact: isCompact,
          ),
          for (final item in soon.take(5))
            _buildUnlockChip(
              icon: ShopHelper.getCategoryIcon(item.category),
              title: item.name,
              subtitle: 'Level ${item.need!.$2}',
              color: ShopHelper.getCategoryColor(item.category),
              isCompact: isCompact,
            ),
        ],
      ),
    );
  }

  Widget _buildUnlockChip({
    required IconData icon,
    required String title,
    required String subtitle,
    required Color color,
    required bool isCompact,
  }) {
    return Container(
      width: isCompact ? 150 : 176,
      margin: const EdgeInsets.only(right: 10),
      padding: EdgeInsets.symmetric(
        horizontal: isCompact ? 10 : 12,
        vertical: isCompact ? 8 : 10,
      ),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.88),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: color.withValues(alpha: 0.24)),
        boxShadow: [
          BoxShadow(
            color: color.withValues(alpha: 0.12),
            blurRadius: 10,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Row(
        children: [
          Container(
            width: isCompact ? 32 : 38,
            height: isCompact ? 32 : 38,
            decoration: BoxDecoration(
              color: color.withValues(alpha: 0.14),
              shape: BoxShape.circle,
            ),
            child: Icon(icon, color: color, size: isCompact ? 18 : 20),
          ),
          const SizedBox(width: 8),
          Expanded(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    color: AppColors.textPrimary,
                    fontWeight: FontWeight.w800,
                    fontSize: isCompact ? 11 : 12,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  subtitle,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    color: AppColors.textSecondary,
                    fontWeight: FontWeight.w700,
                    fontSize: isCompact ? 10 : 11,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  /// A face, a voice and a cheer. The hero shows each one as it is picked.
  Widget _buildPersonalityStep() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(10),
      child: Column(
        children: [
          for (final (kind, title, act) in const [
            (ShopCategory.looks, 'Their face', null),
            (ShopCategory.voices, 'Their voice', 'voice'),
            (ShopCategory.cheers, 'Their cheer', 'cheer'),
          ]) ...[
            Semantics(
              header: true,
              child: Text(
                title,
                style: Theme.of(context)
                    .textTheme
                    .titleMedium
                    ?.copyWith(fontWeight: FontWeight.bold),
              ),
            ),
            const SizedBox(height: 2),
            Wrap(
              alignment: WrapAlignment.center,
              spacing: 8,
              runSpacing: 4,
              children: [
                for (final item in ShopDatabase.getByCategory(kind))
                  ChoiceChip(
                    avatar: traitOf(_worn, kind) == item
                        ? null // the tick goes here
                        : ExcludeSemantics(child: Text(item.emoji)),
                    label: Text(item.name),
                    labelStyle: const TextStyle(
                      color: AppColors.textPrimary,
                      fontWeight: FontWeight.w600,
                    ),
                    checkmarkColor: AppColors.textPrimary,
                    selected: traitOf(_worn, kind) == item,
                    materialTapTargetSize: MaterialTapTargetSize.padded,
                    onSelected: (_) {
                      setState(() {
                        _worn = ShopDatabase.dress(_worn, item, on: true);
                        if (act != null) _perform(act);
                      });
                      HapticFeedback.selectionClick();
                    },
                  ),
              ],
            ),
            const SizedBox(height: 4),
          ],
        ],
      ),
    );
  }

  Widget _buildNavigationButtons(BuildContext context,
      {bool isCompact = false}) {
    return Container(
      padding: EdgeInsets.all(isCompact ? 12 : 20),
      child: LayoutBuilder(
        builder: (context, constraints) {
          final compact = isCompact || constraints.maxWidth < 400;

          return Row(
            children: [
              if (_currentStep > 0)
                Expanded(
                  child: OutlinedButton(
                    onPressed: () {
                      _previousStep();
                      HapticFeedback.lightImpact();
                    },
                    style: OutlinedButton.styleFrom(
                      backgroundColor: Colors.white,
                      padding:
                          EdgeInsets.symmetric(vertical: compact ? 10 : 16),
                      side: BorderSide(
                          color: _getStepColor(_currentStep), width: 2),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(16),
                      ),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(Icons.arrow_back,
                            color: _stepLabelInk(_getStepColor(_currentStep)),
                            size: compact ? 18 : 24),
                        SizedBox(width: compact ? 4 : 8),
                        Flexible(
                            child: Text(
                          'Back',
                          style: TextStyle(
                            fontSize: compact ? 13 : 16,
                            fontWeight: FontWeight.bold,
                            color: _stepLabelInk(_getStepColor(_currentStep)),
                          ),
                        )),
                      ],
                    ),
                  ),
                ),
              if (_currentStep > 0) SizedBox(width: isCompact ? 8 : 16),
              Expanded(
                child: ElevatedButton(
                  onPressed: () {
                    if (_currentStep < 3) {
                      _nextStep();
                    } else {
                      _createAvatar();
                    }
                    HapticFeedback.mediumImpact();
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: _getStepColor(_currentStep),
                    foregroundColor: _stepInk(_getStepColor(_currentStep)),
                    padding:
                        EdgeInsets.symmetric(vertical: isCompact ? 12 : 16),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16),
                    ),
                    elevation: 4,
                    shadowColor:
                        _getStepColor(_currentStep).withValues(alpha: 0.4),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Flexible(
                          child: Text(
                        _currentStep < 3 ? 'Continue' : '🚀 Start Adventure!',
                        textAlign: TextAlign.center,
                        style: TextStyle(
                          fontSize: isCompact ? 14 : 16,
                          fontWeight: FontWeight.bold,
                        ),
                      )),
                      if (_currentStep < 3) ...[
                        SizedBox(width: isCompact ? 4 : 8),
                        Icon(Icons.arrow_forward, size: isCompact ? 20 : 24),
                      ],
                    ],
                  ),
                ),
              ),
            ],
          );
        },
      ),
    );
  }
}

// Celebration dialog with animated character
class _CelebrationDialog extends StatefulWidget {
  final String character;
  final String skinColor;
  final String outfitId;
  final String accessoryId;
  final String name;
  final VoidCallback onComplete;

  const _CelebrationDialog({
    required this.character,
    required this.skinColor,
    required this.outfitId,
    required this.accessoryId,
    required this.name,
    required this.onComplete,
  });

  @override
  State<_CelebrationDialog> createState() => _CelebrationDialogState();
}

class _CelebrationDialogState extends State<_CelebrationDialog>
    with TickerProviderStateMixin {
  late AnimationController _scaleController;
  late AnimationController _confettiController;
  late Animation<double> _scale;
  bool _reduceMotion = false;

  @override
  void initState() {
    super.initState();
    _scaleController = AnimationController(
      duration: const Duration(milliseconds: 600),
      vsync: this,
    );
    _scale =
        CurvedAnimation(parent: _scaleController, curve: Curves.elasticOut);

    _confettiController = AnimationController(
      duration: const Duration(seconds: 3),
      vsync: this,
    );

    _scaleController.forward();
    _confettiController.forward();

    Future.delayed(const Duration(seconds: 3), () {
      if (mounted) widget.onComplete();
    });
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final reduceMotion = MediaQuery.of(context).disableAnimations;
    if (_reduceMotion == reduceMotion) return;
    _reduceMotion = reduceMotion;
    if (_reduceMotion) {
      _scaleController.value = 1;
      _confettiController.stop();
    }
  }

  @override
  void dispose() {
    _scaleController.dispose();
    _confettiController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final size = MediaQuery.of(context).size;
    final dialogWidth = (size.width - 32).clamp(280.0, 420.0).toDouble();
    return Dialog(
      backgroundColor: Colors.transparent,
      child: Stack(
        alignment: Alignment.center,
        children: [
          AnimatedBuilder(
            animation: _confettiController,
            builder: (context, child) {
              return CustomPaint(
                painter: _ConfettiPainter(
                  _reduceMotion ? 0 : _confettiController.value,
                ),
                size: Size(dialogWidth, 400),
              );
            },
          ),
          ScaleTransition(
            scale: _scale,
            child: Container(
              width: dialogWidth,
              padding: const EdgeInsets.all(32),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(32),
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withValues(alpha: 0.2),
                    blurRadius: 30,
                    spreadRadius: 5,
                  ),
                ],
              ),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  const Text('🎉', style: TextStyle(fontSize: 50)),
                  const SizedBox(height: 16),
                  AnimatedCharacter(
                    character: widget.character,
                    skinColor: widget.skinColor,
                    outfitId: widget.outfitId,
                    accessoryId: widget.accessoryId,
                    size: 80,
                    animation: CharacterAnimation.celebrating,
                    showParticles: !_reduceMotion,
                  ),
                  const SizedBox(height: 16),
                  ShaderMask(
                    shaderCallback: (bounds) => const LinearGradient(
                      colors: [AppColors.primary, AppColors.secondary],
                    ).createShader(bounds),
                    child: const Text(
                      'Welcome!',
                      style: TextStyle(
                        fontSize: 32,
                        fontWeight: FontWeight.bold,
                        color: Colors.white,
                      ),
                    ),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    widget.name,
                    style: const TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.w500,
                      color: AppColors.textPrimary,
                    ),
                  ),
                  const SizedBox(height: 16),
                  const Text(
                    'Your adventure begins now!',
                    style: TextStyle(
                      fontSize: 14,
                      color: AppColors.textSecondary,
                    ),
                  ),
                  const SizedBox(height: 24),
                  const CircularProgressIndicator(),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

// Confetti painter
class _ConfettiPainter extends CustomPainter {
  final double animation;

  _ConfettiPainter(this.animation);

  @override
  void paint(Canvas canvas, Size size) {
    final colors = [
      AppColors.primary,
      AppColors.secondary,
      AppColors.tertiary,
      AppColors.success,
      Colors.purple,
      Colors.orange,
    ];

    final paint = Paint()..style = PaintingStyle.fill;
    final random = math.Random(42);

    for (int i = 0; i < 40; i++) {
      final startX = random.nextDouble() * size.width;
      const startY = -50.0;
      final endX = startX + (random.nextDouble() - 0.5) * 100;
      final endY = size.height + 50;

      final x = startX + (endX - startX) * animation;
      final y = startY + (endY - startY) * animation;
      final rotation = animation * math.pi * 4 + i;
      final opacity = (1.0 - animation * 0.5).clamp(0.0, 1.0);

      paint.color = colors[i % colors.length].withValues(alpha: opacity);

      canvas.save();
      canvas.translate(x, y);
      canvas.rotate(rotation);

      if (i % 3 == 0) {
        canvas.drawRect(const Rect.fromLTWH(-4, -8, 8, 16), paint);
      } else if (i % 3 == 1) {
        canvas.drawCircle(Offset.zero, 5, paint);
      } else {
        final path = Path()
          ..moveTo(0, -6)
          ..lineTo(6, 6)
          ..lineTo(-6, 6)
          ..close();
        canvas.drawPath(path, paint);
      }

      canvas.restore();
    }
  }

  @override
  bool shouldRepaint(covariant _ConfettiPainter oldDelegate) {
    return oldDelegate.animation != animation;
  }
}
