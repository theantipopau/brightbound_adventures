import 'package:brightbound_adventures/ui/themes/app_theme.dart';
import 'package:flutter/material.dart';

/// The 3D world's own look, for the Flutter screens around it: plum ink, sun
/// yellow and chunky edges. Always light, as the world is.
abstract final class GameLook {
  static const ink = Color(0xFF2B1C50);
  static const sun = Color(0xFFFFD23F);
  static const ice = Color(0xFFEAF4FF);

  /// A white card with a thick edge and a solid shadow.
  static const panel = BoxDecoration(
    color: Color(0xFFFFFFFF),
    borderRadius: BorderRadius.all(Radius.circular(28)),
    border: Border.fromBorderSide(BorderSide(color: ink, width: 4)),
    boxShadow: [BoxShadow(color: ink, offset: Offset(0, 6))],
  );

  static final ThemeData theme = _build();

  static ThemeData _build() {
    final base = AppTheme.lightTheme();
    final text = base.textTheme.apply(
      fontFamily: AppTypography.fontPrimary,
      bodyColor: ink,
      displayColor: ink,
    );
    const edge = BorderSide(color: ink, width: 2);
    return base.copyWith(
      textTheme: text,
      colorScheme: base.colorScheme.copyWith(
        primary: sun,
        onPrimary: ink,
        onSurface: ink,
      ),
      chipTheme: base.chipTheme.copyWith(
        backgroundColor: ice,
        selectedColor: sun,
        side: edge,
        labelStyle: text.bodyMedium?.copyWith(
          fontWeight: FontWeight.w600,
          color: ink,
        ),
        checkmarkColor: ink,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
      ),
    );
  }

  /// A chunky button, sitting on a solid shadow.
  static Widget button({
    required VoidCallback onPressed,
    required Widget child,
    bool main = true,
  }) =>
      DecoratedBox(
        decoration: BoxDecoration(
          color: ink,
          borderRadius: BorderRadius.circular(20),
          boxShadow: const [BoxShadow(color: ink, offset: Offset(0, 5))],
        ),
        child: FilledButton(
          onPressed: onPressed,
          style: FilledButton.styleFrom(
            backgroundColor: main ? sun : ice,
            foregroundColor: ink,
            minimumSize: const Size(48, 52),
            tapTargetSize: MaterialTapTargetSize.shrinkWrap,
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(20),
              side: const BorderSide(color: ink, width: 3),
            ),
            textStyle: const TextStyle(
              fontFamily: AppTypography.fontPrimary,
              fontSize: 18,
              fontWeight: FontWeight.w600,
            ),
          ),
          child: child,
        ),
      );
}
