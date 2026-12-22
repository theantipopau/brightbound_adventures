import 'package:flutter/material.dart';
import 'package:brightbound_adventures/core/utils/isometric_engine.dart';
import 'package:brightbound_adventures/core/utils/world_map_isometric_helper.dart';

/// Shadow painter for 3D depth
class ShadowPainter extends CustomPainter {
  final IsometricPosition? avatarPosition;

  /// Screen-space pawn anchor (takes precedence over [avatarPosition]) so
  /// the shadow follows the exact point on the route the pawn stands on.
  final Offset? avatarScreenOffset;

  ShadowPainter({
    this.avatarPosition,
    this.avatarScreenOffset,
  });

  @override
  void paint(Canvas canvas, Size size) {
    final shadowPaint = Paint()
      ..color = Colors.black.withValues(alpha: 0.2)
      ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 15);

    // Draw avatar shadow
    final Offset? avatarScreen = avatarScreenOffset ??
        (avatarPosition == null
            ? null
            : WorldMapIsometricHelper.gridToScreen(avatarPosition!, size));
    if (avatarScreen != null) {
      final shadowCenter = avatarScreen + const Offset(10, 35);

      canvas.drawOval(
        Rect.fromCenter(center: shadowCenter, width: 50, height: 20),
        shadowPaint,
      );
    }
  }

  @override
  bool shouldRepaint(ShadowPainter oldDelegate) {
    return avatarPosition != oldDelegate.avatarPosition ||
        avatarScreenOffset != oldDelegate.avatarScreenOffset;
  }
}
