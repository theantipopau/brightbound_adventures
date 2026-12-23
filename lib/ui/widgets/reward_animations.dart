import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:lottie/lottie.dart';

import 'package:brightbound_adventures/core/services/audio_manager.dart';

/// Animated star burst effect for earning rewards
class StarBurstAnimation extends StatefulWidget {
  final int starCount;
  final VoidCallback? onComplete;
  final Color color;

  const StarBurstAnimation({
    super.key,
    this.starCount = 1,
    this.onComplete,
    this.color = Colors.amber,
  });

  @override
  State<StarBurstAnimation> createState() => _StarBurstAnimationState();
}

class _StarBurstAnimationState extends State<StarBurstAnimation>
    with TickerProviderStateMixin {
  late AnimationController _burstController;
  late AnimationController _pulseController;
  late Animation<double> _scaleAnimation;
  late Animation<double> _opacityAnimation;
  final List<_StarParticle> _particles = [];

  @override
  void initState() {
    super.initState();

    _burstController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1500),
    );

    _pulseController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 600),
    )..repeat(reverse: true);

    _scaleAnimation = Tween<double>(
      begin: 0.0,
      end: 1.5,
    ).animate(CurvedAnimation(
      parent: _burstController,
      curve: const Interval(0.0, 0.5, curve: Curves.elasticOut),
    ));

    _opacityAnimation = Tween<double>(
      begin: 1.0,
      end: 0.0,
    ).animate(CurvedAnimation(
      parent: _burstController,
      curve: const Interval(0.6, 1.0, curve: Curves.easeOut),
    ));

    // Create particles
    final random = math.Random();
    for (int i = 0; i < 12; i++) {
      _particles.add(_StarParticle(
        angle: (i / 12) * 2 * math.pi,
        speed: 80 + random.nextDouble() * 60,
        size: 8 + random.nextDouble() * 8,
        rotationSpeed: (random.nextDouble() - 0.5) * 4,
      ));
    }

    _burstController.forward().then((_) {
      widget.onComplete?.call();
    });
  }

  @override
  void dispose() {
    _burstController.dispose();
    _pulseController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: Listenable.merge([_burstController, _pulseController]),
      builder: (context, child) {
        return Stack(
          alignment: Alignment.center,
          children: [
            // Particles
            ..._particles.map((particle) {
              final progress = _burstController.value;
              final distance = particle.speed * progress;
              final dx = math.cos(particle.angle) * distance;
              final dy = math.sin(particle.angle) * distance;
              final rotation = particle.rotationSpeed * progress * math.pi;

              return Transform.translate(
                offset: Offset(dx, dy),
                child: Transform.rotate(
                  angle: rotation,
                  child: Opacity(
                    opacity: _opacityAnimation.value,
                    child: _StarShape(
                      size: particle.size,
                      color: widget.color,
                    ),
                  ),
                ),
              );
            }),
            // Central star
            Transform.scale(
              scale: _scaleAnimation.value * (1 + _pulseController.value * 0.1),
              child: Opacity(
                opacity: _opacityAnimation.value,
                child: Container(
                  width: 80,
                  height: 80,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    boxShadow: [
                      BoxShadow(
                        color: widget.color.withValues(alpha: 0.6),
                        blurRadius: 20,
                        spreadRadius: 5,
                      ),
                    ],
                  ),
                  child: Center(
                    child: Text(
                      widget.starCount > 1 ? '+${widget.starCount}⭐' : '⭐',
                      style: TextStyle(
                        fontSize: widget.starCount > 1 ? 24 : 40,
                        shadows: [
                          Shadow(
                            color: widget.color,
                            blurRadius: 10,
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ],
        );
      },
    );
  }
}

class _StarParticle {
  final double angle;
  final double speed;
  final double size;
  final double rotationSpeed;

  _StarParticle({
    required this.angle,
    required this.speed,
    required this.size,
    required this.rotationSpeed,
  });
}

class _StarShape extends StatelessWidget {
  final double size;
  final Color color;

  const _StarShape({
    required this.size,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    return CustomPaint(
      size: Size(size, size),
      painter: _StarPainter(color: color),
    );
  }
}

class _StarPainter extends CustomPainter {
  final Color color;

  _StarPainter({required this.color});

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.fill;

    final center = Offset(size.width / 2, size.height / 2);
    final outerRadius = size.width / 2;
    final innerRadius = outerRadius * 0.4;

    final path = Path();
    const points = 5;

    for (int i = 0; i < points * 2; i++) {
      final radius = i.isEven ? outerRadius : innerRadius;
      final angle = (i * math.pi / points) - math.pi / 2;
      final point = Offset(
        center.dx + radius * math.cos(angle),
        center.dy + radius * math.sin(angle),
      );

      if (i == 0) {
        path.moveTo(point.dx, point.dy);
      } else {
        path.lineTo(point.dx, point.dy);
      }
    }

    path.close();
    canvas.drawPath(path, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

/// A6 — Lottie overlay for the XP level-up moment.
///
/// Full-screen, auto-dismisses after the animation completes (~2 s),
/// dismissible early by tap, and collapses to a **static** first frame
/// under reduced motion (no motion, same content). Plays the level-up
/// fanfare through AudioManager on launch (sound is gated by the audio
/// settings and inert in the widget-test harness).
class LevelUpOverlay extends StatefulWidget {
  final int newLevel;
  final VoidCallback? onDismiss;

  const LevelUpOverlay({super.key, required this.newLevel, this.onDismiss});

  @override
  State<LevelUpOverlay> createState() => _LevelUpOverlayState();
}

class _LevelUpOverlayState extends State<LevelUpOverlay>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  bool _reduceMotion = false;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(vsync: this);
    AudioManager().playLevelUp();
    Future<void>.delayed(const Duration(seconds: 3), () {
      if (mounted && !_controller.isAnimating) _dismiss();
    });
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    if (_reduceMotion == reduce) return;
    _reduceMotion = reduce;
    if (reduce) {
      // Static frame: park the controller at a fixed point in the file.
      _controller.stop();
      _controller.value = 0.6;
    }
  }

  void _dismiss() {
    if (!mounted) return;
    Navigator.of(context, rootNavigator: true).pop();
    widget.onDismiss?.call();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: _dismiss,
      child: Material(
        color: Colors.black54,
        child: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Lottie.asset(
                'assets/lottie/level_up.json',
                width: 320,
                height: 320,
                repeat: !_reduceMotion,
                animate: !_reduceMotion,
                onLoaded: (composition) {
                  _controller.duration = composition.duration;
                  if (!_reduceMotion) {
                    _controller.forward().then((_) {
                      if (mounted) _dismiss();
                    });
                  }
                },
                errorBuilder: (_, __, ___) => const Icon(
                  Icons.auto_awesome_rounded,
                  color: Colors.amber,
                  size: 120,
                ),
              ),
              const SizedBox(height: 12),
              Text(
                'Level ${widget.newLevel}! 🎉',
                style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                      color: Colors.white,
                      fontWeight: FontWeight.w900,
                    ),
              ),
              const SizedBox(height: 6),
              Text(
                'Tap anywhere to continue',
                style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                      color: Colors.white70,
                    ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// A6 — Lottie overlay for the badge/achievement unlock moment. Same
/// contract as [LevelUpOverlay]: auto-dismiss, tap dismiss, static frame
/// under reduced motion.
class BadgeUnlockOverlay extends StatefulWidget {
  final String achievementName;
  final VoidCallback? onDismiss;

  const BadgeUnlockOverlay({
    super.key,
    required this.achievementName,
    this.onDismiss,
  });

  @override
  State<BadgeUnlockOverlay> createState() => _BadgeUnlockOverlayState();
}

class _BadgeUnlockOverlayState extends State<BadgeUnlockOverlay>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  bool _reduceMotion = false;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(vsync: this);
    AudioManager().playUnlock();
    Future<void>.delayed(const Duration(seconds: 3), () {
      if (mounted && !_controller.isAnimating) _dismiss();
    });
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    if (_reduceMotion == reduce) return;
    _reduceMotion = reduce;
    if (reduce) {
      _controller.stop();
      _controller.value = 0.6;
    }
  }

  void _dismiss() {
    if (!mounted) return;
    Navigator.of(context, rootNavigator: true).pop();
    widget.onDismiss?.call();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: _dismiss,
      child: Material(
        color: Colors.black54,
        child: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Lottie.asset(
                'assets/lottie/badge_unlock.json',
                width: 240,
                height: 240,
                repeat: !_reduceMotion,
                animate: !_reduceMotion,
                onLoaded: (composition) {
                  _controller.duration = composition.duration;
                  if (!_reduceMotion) {
                    _controller.forward().then((_) {
                      if (mounted) _dismiss();
                    });
                  }
                },
                errorBuilder: (_, __, ___) => const Icon(
                  Icons.emoji_events_rounded,
                  color: Colors.amber,
                  size: 120,
                ),
              ),
              const SizedBox(height: 12),
              Text(
                widget.achievementName,
                style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                      color: Colors.white,
                      fontWeight: FontWeight.w900,
                    ),
              ),
              Text(
                'Badge unlocked! Tap to continue',
                style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                      color: Colors.white70,
                    ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Pushes the A6 level-up Lottie overlay as a fullscreen dialog route.
Future<void> showLevelUpOverlay(BuildContext context, int newLevel) {
  return Navigator.of(context, rootNavigator: true).push(
    PageRouteBuilder<void>(
      opaque: false,
      barrierDismissible: true,
      pageBuilder: (_, __, ___) => LevelUpOverlay(newLevel: newLevel),
      transitionsBuilder: (_, animation, __, child) =>
          FadeTransition(opacity: animation, child: child),
    ),
  );
}

/// Pushes the A6 badge-unlock Lottie overlay as a fullscreen dialog route.
Future<void> showBadgeUnlockOverlay(
    BuildContext context, String achievementName) {
  return Navigator.of(context, rootNavigator: true).push(
    PageRouteBuilder<void>(
      opaque: false,
      barrierDismissible: true,
      pageBuilder: (_, __, ___) =>
          BadgeUnlockOverlay(achievementName: achievementName),
      transitionsBuilder: (_, animation, __, child) =>
          FadeTransition(opacity: animation, child: child),
    ),
  );
}

/// Overlay helper to show reward animations
class RewardAnimationOverlay {
  static OverlayEntry? _currentOverlay;

  /// Show star burst animation
  static void showStarBurst(
    BuildContext context, {
    int starCount = 1,
    VoidCallback? onComplete,
  }) {
    _removeCurrentOverlay();

    final overlay = Overlay.of(context);
    _currentOverlay = OverlayEntry(
      builder: (context) => Positioned.fill(
        child: Material(
          color: Colors.black26,
          child: Center(
            child: StarBurstAnimation(
              starCount: starCount,
              onComplete: () {
                _removeCurrentOverlay();
                onComplete?.call();
              },
            ),
          ),
        ),
      ),
    );

    overlay.insert(_currentOverlay!);
  }

  static void _removeCurrentOverlay() {
    _currentOverlay?.remove();
    _currentOverlay = null;
  }
}
