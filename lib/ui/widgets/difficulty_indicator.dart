import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:flutter/material.dart';

/// The NAPLAN year a question is pitched at. A star marks the harder half
/// of that year.
class DifficultyIndicator extends StatelessWidget {
  const DifficultyIndicator({
    super.key,
    required this.level,
    this.color = Colors.amber,
  });

  /// Bank level, 1 to 8.
  final int level;
  final Color color;

  @override
  Widget build(BuildContext context) {
    final hard = level.isEven;
    return Semantics(
      label: 'Year ${yearOf(level)} level${hard ? ', challenge' : ''}',
      excludeSemantics: true,
      child: Text(
        'Year ${yearOf(level)}${hard ? ' ★' : ''}',
        style: TextStyle(
          color: color,
          fontSize: 12,
          fontWeight: FontWeight.w700,
        ),
      ),
    );
  }
}
