import 'package:brightbound_adventures/ui/themes/index.dart';
import 'package:flutter/material.dart';

/// A question, with any text or table it is about set above it.
///
/// Bank questions put a blank line before the question itself. What comes
/// before is for reading, so it is lighter and left aligned; the question
/// stays bold in [style].
class QuestionText extends StatelessWidget {
  const QuestionText(this.text,
      {super.key, required this.style, this.textAlign});

  final String text;
  final TextStyle style;
  final TextAlign? textAlign;

  @override
  Widget build(BuildContext context) {
    final split = text.lastIndexOf('\n\n');
    if (split < 0) return Text(text, style: style, textAlign: textAlign);
    final size = style.fontSize ?? 20;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(
          text.substring(0, split).trim(),
          style: style.copyWith(
            fontSize: (size - 3).clamp(16, 19).toDouble(),
            fontWeight: FontWeight.w500,
            height: 1.5,
          ),
        ),
        const SizedBox(height: AppSpacing.md),
        Text(text.substring(split).trim(), style: style, textAlign: textAlign),
      ],
    );
  }
}
