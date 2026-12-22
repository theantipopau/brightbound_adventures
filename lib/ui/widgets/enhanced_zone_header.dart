import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:brightbound_adventures/core/models/avatar.dart';
import 'package:brightbound_adventures/ui/themes/app_theme.dart';
import 'package:brightbound_adventures/ui/widgets/animated_character.dart';

/// Enhanced zone header with animated character and themed decorations
class EnhancedZoneHeader extends StatefulWidget {
  final String zoneId;
  final String zoneName;
  final String zoneDescription;
  final Color zoneColor;
  final Avatar? avatar;

  const EnhancedZoneHeader({
    super.key,
    required this.zoneId,
    required this.zoneName,
    required this.zoneDescription,
    required this.zoneColor,
    this.avatar,
  });

  @override
  State<EnhancedZoneHeader> createState() => _EnhancedZoneHeaderState();
}

class _EnhancedZoneHeaderState extends State<EnhancedZoneHeader>
    with TickerProviderStateMixin {
  late AnimationController _floatController;
  late AnimationController _particleController;

  final List<_FloatingParticle> _particles = [];

  @override
  void initState() {
    super.initState();

    _floatController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 2500),
    )..repeat(reverse: true);

    _particleController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 8000),
    )..repeat();

    _initParticles();
  }

  void _initParticles() {
    final random = math.Random();
    final particleData = _getZoneParticles();

    for (int i = 0; i < 15; i++) {
      _particles.add(_FloatingParticle(
        emoji: particleData[random.nextInt(particleData.length)],
        x: random.nextDouble(),
        startY: 0.8 + random.nextDouble() * 0.4,
        speed: 0.3 + random.nextDouble() * 0.4,
        size: 14 + random.nextDouble() * 10,
        wobble: random.nextDouble() * 2 * math.pi,
        wobbleSpeed: 1 + random.nextDouble() * 2,
      ));
    }
  }

  List<String> _getZoneParticles() {
    return WorldTokens.fromZoneId(widget.zoneId).ambientParticles;
  }

  String _getZoneEmoji() {
    return WorldTokens.fromZoneId(widget.zoneId).emoji;
  }

  @override
  void dispose() {
    _floatController.dispose();
    _particleController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: Listenable.merge([_floatController, _particleController]),
      builder: (context, child) {
        return Container(
          decoration: BoxDecoration(
            gradient: WorldTokens.fromZoneId(widget.zoneId).headerGradient,
          ),
          child: Stack(
            children: [
              // Background decorations
              ..._buildBackgroundDecorations(),

              // Floating particles
              ..._particles.map((p) => _buildParticle(p)),

              // Main content
              Padding(
                padding: const EdgeInsets.all(20),
                child: Row(
                  children: [
                    // Left side - Zone info
                    Expanded(
                      flex: 2,
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          // Zone emoji with animation
                          Hero(
                            tag: 'zone_icon_${widget.zoneId}',
                            child: Transform.translate(
                              offset: Offset(
                                  0,
                                  math.sin(_floatController.value * math.pi) *
                                      5),
                              child: Text(
                                _getZoneEmoji(),
                                style: const TextStyle(
                                  fontSize: 48,
                                  decoration: TextDecoration
                                      .none, // Fix hero flight text style
                                ),
                              ),
                            ),
                          ),
                          const SizedBox(height: 8),
                          Text(
                            widget.zoneName
                                .replaceFirst(RegExp(r'^[^\s]+\s'), ''),
                            style: const TextStyle(
                              color: Colors.white,
                              fontSize: 28,
                              fontWeight: FontWeight.bold,
                              shadows: [
                                Shadow(
                                  color: Colors.black26,
                                  blurRadius: 4,
                                  offset: Offset(0, 2),
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            widget.zoneDescription,
                            style: TextStyle(
                              color: Colors.white.withValues(alpha: 0.9),
                              fontSize: 14,
                            ),
                          ),
                        ],
                      ),
                    ),

                    // Right side - Animated character
                    if (widget.avatar != null)
                      Expanded(
                        flex: 1,
                        child: _buildAnimatedCharacter(),
                      ),
                  ],
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  List<Widget> _buildBackgroundDecorations() {
    return [
      // Large decorative shapes
      Positioned(
        right: -30,
        top: -30,
        child: Opacity(
          opacity: 0.1,
          child: Container(
            width: 150,
            height: 150,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: Colors.white,
            ),
          ),
        ),
      ),
      Positioned(
        left: -20,
        bottom: -20,
        child: Opacity(
          opacity: 0.08,
          child: Container(
            width: 100,
            height: 100,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: Colors.white,
            ),
          ),
        ),
      ),
    ];
  }

  Widget _buildParticle(_FloatingParticle particle) {
    final progress = _particleController.value;
    // Calculate Y position (moving upward)
    final y = (particle.startY - progress * particle.speed) % 1.2;
    // Horizontal wobble
    final wobbleOffset = math.sin(
            (progress * particle.wobbleSpeed + particle.wobble) * math.pi * 2) *
        0.05;
    final x = particle.x + wobbleOffset;
    // Fade based on position
    final opacity = y > 0.1 ? (y < 0.9 ? 1.0 : (1.2 - y) / 0.3) : y / 0.1;

    return Positioned(
      left: x * MediaQuery.of(context).size.width * 0.5,
      top: y * 200,
      child: Opacity(
        opacity: opacity.clamp(0.0, 0.6),
        child: Text(
          particle.emoji,
          style: TextStyle(fontSize: particle.size),
        ),
      ),
    );
  }

  Widget _buildAnimatedCharacter() {
    final avatar = widget.avatar!;

    return Transform.translate(
      offset: Offset(0, math.sin(_floatController.value * math.pi) * 3),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          SizedBox(
            height: 122,
            child: FittedBox(
              child: AnimatedCharacter(
                character: avatar.baseCharacter,
                skinColor: avatar.skinColor,
                outfitId: avatar.outfitId,
                accessoryId: avatar.accessoryId,
                size: 100,
              ),
            ),
          ),
          // Name badge
          Container(
            constraints: const BoxConstraints(maxWidth: 122),
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: 0.9),
              borderRadius: BorderRadius.circular(999),
              border: Border.all(
                color: widget.zoneColor.withValues(alpha: 0.24),
              ),
            ),
            child: Text(
              avatar.name,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                color: widget.zoneColor,
                fontWeight: FontWeight.w900,
                fontSize: 12,
                fontFamily: AppTheme.fontPrimary,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _FloatingParticle {
  final String emoji;
  final double x;
  final double startY;
  final double speed;
  final double size;
  final double wobble;
  final double wobbleSpeed;

  _FloatingParticle({
    required this.emoji,
    required this.x,
    required this.startY,
    required this.speed,
    required this.size,
    required this.wobble,
    required this.wobbleSpeed,
  });
}
