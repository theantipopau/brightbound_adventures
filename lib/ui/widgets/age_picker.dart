import 'package:brightbound_adventures/core/services/adaptive_difficulty_service.dart';
import 'package:brightbound_adventures/ui/themes/index.dart';
import 'package:brightbound_adventures/core/utils/boot_screen.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

/// "How old are you?" as big buttons, so nobody has to type a number.
class AgePicker extends StatelessWidget {
  const AgePicker({super.key, required this.age, required this.onChanged});

  static const youngest = 4;

  /// Stands for 15 and over, where the questions no longer change.
  static const oldest = 15;

  final int? age;
  final ValueChanged<int> onChanged;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Wrap(
      alignment: WrapAlignment.center,
      spacing: AppSpacing.sm,
      runSpacing: AppSpacing.sm,
      children: [
        for (var i = youngest; i <= oldest; i++)
          ChoiceChip(
            // Fixed size with no tick, so choosing never moves the buttons.
            label: SizedBox(
              width: 26,
              child:
                  Text(i == oldest ? '$i+' : '$i', textAlign: TextAlign.center),
            ),
            showCheckmark: false,
            selectedColor: scheme.primary,
            side: BorderSide(
              color: scheme.onSurface,
              width: age == i ? 3 : 1,
            ),
            tooltip: i == oldest ? '$i or older' : '$i years old',
            selected: age == i,
            onSelected: (_) => onChanged(i),
            labelStyle: TextStyle(
              color: age == i ? scheme.onPrimary : null,
              fontSize: 18,
              fontWeight: FontWeight.w800,
            ),
            padding: const EdgeInsets.symmetric(vertical: 10),
            materialTapTargetSize: MaterialTapTargetSize.padded,
          ),
      ],
    );
  }
}

/// Asks for the age when a returning player has never given one.
Future<void> askAgeIfUnknown(BuildContext context) async {
  final levels = context.read<AdaptiveDifficultyService>();
  if (levels.age != null) return;
  hideBootScreen();
  final age = await showDialog<int>(
    context: context,
    barrierDismissible: false,
    builder: (context) => AlertDialog(
      scrollable: true,
      title: const Text('How old are you?', textAlign: TextAlign.center),
      content: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          const Text(
            'We will pick questions that are just right for you.',
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: AppSpacing.md),
          AgePicker(age: null, onChanged: (i) => Navigator.pop(context, i)),
        ],
      ),
    ),
  );
  if (age != null) await levels.setAge(age);
}
