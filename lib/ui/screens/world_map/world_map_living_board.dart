import 'package:flutter/material.dart';
import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/utils/board_path.dart';
import 'package:brightbound_adventures/core/utils/isometric_engine.dart';
import 'package:brightbound_adventures/ui/painters/board_tile_painter.dart';
import 'package:brightbound_adventures/ui/painters/path_painter.dart';
import 'package:brightbound_adventures/ui/painters/shadow_painter.dart';
import 'parallax_map_layer.dart';

/// Composition boundary for the world-map board.
///
/// The parent still owns scene data, selection, movement, and navigation.
/// This widget owns only the ordered visual layers that make up the board.
class WorldMapLivingBoard extends StatelessWidget {
  final List<ZoneData> zones;
  final Map<String, Offset> screenPositions;
  final IsometricPosition? avatarPosition;

  /// Exact screen-space anchor of the pawn's feet. Set during travel so the
  /// ground shadow tracks the character along the curved route instead of
  /// cutting the corner with a straight iso lerp.
  final Offset? avatarScreenOffset;
  final Animation<double> pathAnimation;
  final int totalStars;
  final double mapZoom;
  final Size size;
  final CustomPainter boardPainter;
  final Widget sceneLayer;

  /// Live camera pan offset proxy driving the A1 parallax bands. Pass
  /// Offset.zero (or omit) for a fully static background.
  final Offset parallaxOffset;

  const WorldMapLivingBoard({
    super.key,
    required this.zones,
    required this.screenPositions,
    required this.avatarPosition,
    this.avatarScreenOffset,
    required this.pathAnimation,
    required this.totalStars,
    required this.mapZoom,
    required this.size,
    required this.boardPainter,
    required this.sceneLayer,
    this.parallaxOffset = Offset.zero,
  });

  @override
  Widget build(BuildContext context) {
    return Stack(
      clipBehavior: Clip.none,
      children: [
        // A1 parallax bands: sky/haze drifts at 0.15×, midground clouds at
        // 0.40× the foreground camera motion (spec multipliers).
        RepaintBoundary(
          child: ParallaxMapLayer(panOffset: parallaxOffset),
        ),
        _paintLayer(
          painter: boardPainter,
        ),
        _paintLayer(
          painter: ShadowPainter(
            avatarPosition: avatarPosition,
            avatarScreenOffset: avatarScreenOffset,
          ),
        ),
        _paintLayer(
          painter: PathPainter(
            zones: zones,
            zoneScreenPositions: screenPositions,
            animation: pathAnimation,
            totalStars: totalStars,
          ),
          animatesEveryFrame: true,
        ),
        // Board spaces sit on top of the painted track, below the scene.
        _paintLayer(
          painter: BoardTilePainter(
            zones: zones,
            positions: screenPositions,
            totalStars: totalStars,
          ),
        ),
        Transform.scale(
          alignment: Alignment.center,
          scale: mapZoom,
          child: sceneLayer,
        ),
      ],
      // The haze sits behind the board; keep everything painted after it so
      // the soft gradient never bleeds over HUD elements (stack is clipped by
      // the parent SafeArea already).
    );
  }

  Widget _paintLayer({
    required CustomPainter painter,
    bool animatesEveryFrame = false,
  }) {
    return RepaintBoundary(
      child: Transform.scale(
        alignment: Alignment.center,
        scale: mapZoom,
        child: CustomPaint(
          painter: painter,
          size: size,
          // Full-screen procedural layers are expensive to re-render —
          // tell the framework each layer is worth raster-caching on its
          // own boundary, and which ones tick every frame (memory audit).
          isComplex: true,
          willChange: animatesEveryFrame,
        ),
      ),
    );
  }
}

class WorldMapBoardPainter extends CustomPainter {
  final List<ZoneData> zones;
  final Map<String, Offset> positions;

  WorldMapBoardPainter({
    required this.zones,
    required this.positions,
  });

  @override
  void paint(Canvas canvas, Size size) {
    if (positions.isEmpty) return;

    final trackPaint = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 12
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round
      ..color = Colors.white.withValues(alpha: 0.48);
    final trackGlow = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 18
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round
      ..color = const Color(0xFF6FC7FF).withValues(alpha: 0.15);

    final orderedPositions = zones
        .map((zone) => positions[zone.id])
        .whereType<Offset>()
        .toList(growable: false);
    if (orderedPositions.length > 1) {
      // Same shared route geometry PathPainter draws, so the white track
      // sits exactly under the gold path instead of a hairline off it.
      final path = BoardPath.fromPositions(orderedPositions).toPath();
      canvas.drawPath(path, trackGlow);
      canvas.drawPath(path, trackPaint);
    }
  }

  @override
  bool shouldRepaint(covariant WorldMapBoardPainter oldDelegate) {
    return oldDelegate.positions != positions;
  }
}
