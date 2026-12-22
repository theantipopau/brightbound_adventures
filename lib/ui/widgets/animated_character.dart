import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'dart:async';
import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:brightbound_adventures/ui/themes/index.dart';
import 'package:brightbound_adventures/ui/widgets/hero_sprite.dart';

/// Animated character widget that displays RPG-style sprite animations
class AnimatedCharacter extends StatefulWidget {
  final String character;

  /// Hex fur colour; null keeps the animal's natural colour.
  final String? skinColor;
  final String? outfitId;
  final String accessoryId;
  final double size;
  final CharacterAnimation animation;
  final bool showShadow;
  final bool showParticles;
  final VoidCallback? onTap;

  const AnimatedCharacter({
    super.key,
    required this.character,
    this.skinColor,
    this.outfitId,
    this.accessoryId = '',
    this.size = 80,
    this.animation = CharacterAnimation.idle,
    this.showShadow = true,
    this.showParticles = false,
    this.onTap,
  });

  @override
  State<AnimatedCharacter> createState() => _AnimatedCharacterState();
}

enum CharacterAnimation {
  idle,
  walking,
  jumping,
  celebrating,
  thinking,
  sleeping,
}

class _AnimatedCharacterState extends State<AnimatedCharacter>
    with TickerProviderStateMixin {
  late AnimationController _bounceController;
  late AnimationController _walkController;
  late AnimationController _particleController;
  late AnimationController _blinkController;
  Timer? _blinkTimer;

  late Animation<double> _bounce;
  late Animation<double> _walkSway;
  bool _reduceMotion = false;
  bool _motionSynced = false;

  @override
  void initState() {
    super.initState();
    _initAnimations();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final reduceMotion = MediaQuery.of(context).disableAnimations;
    if (_motionSynced && _reduceMotion == reduceMotion) return;
    _motionSynced = true;
    _reduceMotion = reduceMotion;
    if (_reduceMotion) {
      _stopAllAnimations();
    } else {
      _startAnimation();
    }
  }

  void _initAnimations() {
    // Bounce animation (idle)
    _bounceController = AnimationController(
      duration: const Duration(milliseconds: 1200),
      vsync: this,
    );
    _bounce = Tween<double>(begin: 0, end: -8).animate(
      CurvedAnimation(parent: _bounceController, curve: Curves.easeInOut),
    );

    // Walk animation
    _walkController = AnimationController(
      duration: const Duration(milliseconds: 400),
      vsync: this,
    );
    _walkSway = Tween<double>(begin: -3, end: 3).animate(
      CurvedAnimation(parent: _walkController, curve: Curves.easeInOut),
    );
    // Particle animation
    _particleController = AnimationController(
      duration: const Duration(seconds: 2),
      vsync: this,
    );

    // Blink animation
    _blinkController = AnimationController(
      duration: const Duration(milliseconds: 150),
      vsync: this,
    );

    _startAnimation();
  }

  void _startAnimation() {
    if (_reduceMotion) {
      _stopAllAnimations();
      return;
    }
    _stopAllAnimations();
    switch (widget.animation) {
      case CharacterAnimation.idle:
        _bounceController.repeat(reverse: true);
        _startBlinking();
        break;
      case CharacterAnimation.walking:
        _walkController.repeat(reverse: true);
        _bounceController.repeat(reverse: true);
        break;
      case CharacterAnimation.jumping:
        _bounceController.duration = const Duration(milliseconds: 600);
        _bounceController.repeat(reverse: true);
        break;
      case CharacterAnimation.celebrating:
        _bounceController.duration = const Duration(milliseconds: 300);
        _bounceController.repeat(reverse: true);
        if (widget.showParticles) _particleController.repeat();
        break;
      case CharacterAnimation.thinking:
        _bounceController.duration = const Duration(milliseconds: 2000);
        _bounceController.repeat(reverse: true);
        break;
      case CharacterAnimation.sleeping:
        _bounceController.duration = const Duration(milliseconds: 3000);
        _bounceController.repeat(reverse: true);
        break;
    }
  }

  void _startBlinking() {
    if (_reduceMotion) return;
    _blinkTimer?.cancel();
    _blinkTimer =
        Timer(Duration(milliseconds: 2000 + math.Random().nextInt(3000)), () {
      if (mounted &&
          !_reduceMotion &&
          widget.animation == CharacterAnimation.idle) {
        _blinkController.forward().then((_) {
          // The hero can leave the screen halfway through a blink.
          if (!mounted) return;
          _blinkController.reverse().then((_) {
            if (mounted) _startBlinking();
          });
        });
      }
    });
  }

  void _stopAllAnimations() {
    _blinkTimer?.cancel();
    _blinkTimer = null;
    _bounceController.stop();
    _walkController.stop();
    _particleController.stop();
    _blinkController.stop();
    _bounceController.value = 0;
    _walkController.value = 0;
    _particleController.value = 0;
    _blinkController.value = 0;
  }

  @override
  void didUpdateWidget(AnimatedCharacter oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.animation != widget.animation) {
      _bounceController.duration = const Duration(milliseconds: 1200);
      _startAnimation();
    }
  }

  @override
  void dispose() {
    _blinkTimer?.cancel();
    _bounceController.dispose();
    _walkController.dispose();
    _particleController.dispose();
    _blinkController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: widget.onTap,
      child: SizedBox(
        width: widget.size * 1.5,
        height: widget.size * 1.8,
        child: Stack(
          alignment: Alignment.center,
          clipBehavior: Clip.none,
          children: [
            // Particles (if enabled)
            if (widget.showParticles && !_reduceMotion)
              AnimatedBuilder(
                animation: _particleController,
                builder: (context, child) {
                  return CustomPaint(
                    painter: _ParticlePainter(
                      _particleController.value,
                      _getCharacterColor(),
                    ),
                    size: Size(widget.size * 1.5, widget.size * 1.8),
                  );
                },
              ),

            // Shadow
            if (widget.showShadow)
              Positioned(
                bottom: 0,
                child: AnimatedBuilder(
                  animation: _bounceController,
                  builder: (context, child) {
                    final ao = Colors.black.withValues(alpha: 0.2);
                    final shadowScale = 1.0 - (_bounce.value.abs() / 20);
                    return Container(
                      width: widget.size * 0.6 * shadowScale,
                      height: widget.size * 0.15,
                      decoration: BoxDecoration(
                        color: ao,
                        borderRadius: BorderRadius.circular(widget.size),
                        // Soft ambient-occlusion halo: keeps the contact
                        // patch feathered instead of a hard ellipse.
                        boxShadow: [
                          BoxShadow(color: ao, blurRadius: 6),
                        ],
                      ),
                    );
                  },
                ),
              ),

            // Character body
            // The sheet leaves room under the feet and above the head for tall
            // hats, so the frame is larger than this box and hangs out of it.
            Positioned(
              left: -widget.size * 0.25,
              bottom: -widget.size * 0.18,
              child: AnimatedBuilder(
                animation: Listenable.merge(
                  [_bounceController, _walkController, _blinkController],
                ),
                builder: (context, child) {
                  return Transform.translate(
                    offset: Offset(
                      widget.animation == CharacterAnimation.walking
                          ? _walkSway.value
                          : 0,
                      _bounce.value,
                    ),
                    child: _buildCharacterBody(),
                  );
                },
              ),
            ),

            // Status indicators
            if (widget.animation == CharacterAnimation.sleeping)
              Positioned(
                top: 0,
                right: 0,
                child: _buildSleepingZzz(),
              ),
            if (widget.animation == CharacterAnimation.thinking)
              Positioned(
                top: 0,
                right: 0,
                child: _buildThinkingBubble(),
              ),
          ],
        ),
      ),
    );
  }

  Widget _buildCharacterBody() {
    final pose = switch (widget.animation) {
      CharacterAnimation.walking when !_reduceMotion =>
        _walkController.value < 0.5 ? HeroPose.walk1 : HeroPose.walk2,
      CharacterAnimation.celebrating ||
      CharacterAnimation.jumping =>
        HeroPose.cheer,
      CharacterAnimation.sleeping => HeroPose.blink,
      _ => _blinkController.value > 0.5 ? HeroPose.blink : HeroPose.idle,
    };
    return HeroSprite(
      character: widget.character,
      size: widget.size * 2,
      pose: pose,
      furColor: _hex(widget.skinColor),
      outfitColor: _hex(ShopDatabase.find(widget.outfitId ?? '')?.color),
      accessoryId: widget.accessoryId,
    );
  }

  static Color? _hex(String? hex) =>
      hex == null ? null : Color(int.parse('0xFF${hex.replaceFirst('#', '')}'));

  Widget _buildSleepingZzz() {
    return TweenAnimationBuilder<double>(
      tween: Tween(begin: 0, end: 1),
      duration: const Duration(seconds: 2),
      builder: (context, value, child) {
        return Column(
          children: List.generate(3, (index) {
            final delay = index * 0.3;
            final opacity = ((value - delay) % 1.0).clamp(0.0, 1.0);
            return Opacity(
              opacity: opacity,
              child: Transform.translate(
                offset: Offset(index * 5.0, -index * 10.0 * opacity),
                child: Text(
                  'Z',
                  style: TextStyle(
                    fontSize: 12 + index * 4.0,
                    fontWeight: FontWeight.bold,
                    color: AppColors.primary,
                  ),
                ),
              ),
            );
          }),
        );
      },
    );
  }

  Widget _buildThinkingBubble() {
    return Container(
      padding: const EdgeInsets.all(8),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.1),
            blurRadius: 8,
          ),
        ],
      ),
      child: const Text('💭', style: TextStyle(fontSize: 20)),
    );
  }

  Color _getCharacterColor() {
    switch (widget.character.toLowerCase()) {
      case 'bear':
        return const Color(0xFF8B4513);
      case 'fox':
        return const Color(0xFFFF6B35);
      case 'rabbit':
        return const Color(0xFFE0E0E0);
      case 'deer':
        return const Color(0xFFD2691E);
      case 'cat':
        return const Color(0xFFFF8C94);
      case 'penguin':
        return const Color(0xFF4A90E2);
      case 'koala':
        return const Color(0xFF9E9E9E);
      case 'panda':
        return const Color(0xFF000000);
      case 'owl':
        return const Color(0xFF8D6E63);
      case 'otter':
        return const Color(0xFFB87333);
      case 'wolf':
        return const Color(0xFF607D8B);
      case 'tiger':
        return const Color(0xFFFF8F00);
      case 'quokka':
        return const Color(0xFFC98A5A);
      case 'platypus':
        return const Color(0xFF7B5E57);
      case 'turtle':
        return const Color(0xFF2E7D32);
      case 'dragon':
        return const Color(0xFF7E57C2);
      case 'kangaroo':
        return const Color(0xFFB5713F);
      case 'echidna':
        return const Color(0xFF6B4A35);
      case 'wombat':
        return const Color(0xFF8A756B);
      case 'kookaburra':
        return const Color(0xFF7A5638);
      case 'cockatoo':
        return const Color(0xFFC9950C);
      case 'devil':
        return const Color(0xFF3A3438);
      case 'lizard':
        return const Color(0xFFB07A3A);
      case 'emu':
        return const Color(0xFF6A5145);
      default:
        return const Color(0xFF8B4513);
    }
  }
}

// Particle painter for celebration effects
class _ParticlePainter extends CustomPainter {
  final double animation;
  final Color color;

  _ParticlePainter(this.animation, this.color);

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()..style = PaintingStyle.fill;
    final random = math.Random(42);

    for (int i = 0; i < 12; i++) {
      final angle = (i / 12) * 2 * math.pi + animation * math.pi * 2;
      final radius = 30 + animation * 40;
      final x = size.width / 2 + math.cos(angle) * radius;
      final y = size.height / 2 + math.sin(angle) * radius - 20;
      final particleSize = 3 + random.nextDouble() * 4;
      final opacity = (1 - animation).clamp(0.0, 1.0);

      final colors = [
        AppColors.primary,
        AppColors.secondary,
        AppColors.tertiary,
        Colors.purple,
      ];
      paint.color = colors[i % colors.length].withValues(alpha: opacity);
      canvas.drawCircle(Offset(x, y), particleSize, paint);
    }
  }

  @override
  bool shouldRepaint(covariant _ParticlePainter oldDelegate) {
    return oldDelegate.animation != animation;
  }
}

/// Walking avatar that moves across the screen
class WalkingAvatar extends StatefulWidget {
  final String character;
  final String skinColor;
  final double size;
  final Offset startPosition;
  final Offset endPosition;
  final Duration duration;
  final VoidCallback? onArrived;

  const WalkingAvatar({
    super.key,
    required this.character,
    this.skinColor = '#E8C4A0',
    this.size = 60,
    required this.startPosition,
    required this.endPosition,
    this.duration = const Duration(seconds: 2),
    this.onArrived,
  });

  @override
  State<WalkingAvatar> createState() => _WalkingAvatarState();
}

class _WalkingAvatarState extends State<WalkingAvatar>
    with SingleTickerProviderStateMixin {
  late AnimationController _moveController;
  late Animation<Offset> _position;

  @override
  void initState() {
    super.initState();
    _moveController = AnimationController(
      duration: widget.duration,
      vsync: this,
    );

    _position = Tween<Offset>(
      begin: widget.startPosition,
      end: widget.endPosition,
    ).animate(CurvedAnimation(
      parent: _moveController,
      curve: Curves.easeInOut,
    ));

    _moveController.addStatusListener((status) {
      if (status == AnimationStatus.completed) {
        widget.onArrived?.call();
      }
    });

    _moveController.forward();
  }

  @override
  void dispose() {
    _moveController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _moveController,
      builder: (context, child) {
        final isMoving = _moveController.isAnimating;
        final direction =
            widget.endPosition.dx > widget.startPosition.dx ? 1.0 : -1.0;

        return Positioned(
          left: _position.value.dx,
          top: _position.value.dy,
          child: Transform.scale(
            scaleX: direction,
            child: AnimatedCharacter(
              character: widget.character,
              skinColor: widget.skinColor,
              size: widget.size,
              animation: isMoving
                  ? CharacterAnimation.walking
                  : CharacterAnimation.idle,
            ),
          ),
        );
      },
    );
  }
}
