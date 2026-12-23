import 'dart:math';

import 'package:flutter/material.dart';

/// Asks a sum most children cannot do yet. True when it is answered.
Future<bool> isGrownUp(BuildContext context) async {
  final random = Random();
  final a = 13 + random.nextInt(7), b = 12 + random.nextInt(8);
  final typed = TextEditingController();
  final said = await showDialog<String>(
    context: context,
    builder: (context) => AlertDialog(
      scrollable: true,
      title: const Text('Ask a grown-up'),
      content: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text('This opens a page outside the game. '
              'Grown-ups: what is $a × $b?'),
          const SizedBox(height: 12),
          TextField(
            controller: typed,
            autofocus: true,
            keyboardType: TextInputType.number,
            decoration: const InputDecoration(labelText: 'Answer'),
            onSubmitted: (v) => Navigator.pop(context, v),
          ),
        ],
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: const Text('Go back'),
        ),
        FilledButton(
          onPressed: () => Navigator.pop(context, typed.text),
          child: const Text('Open the page'),
        ),
      ],
    ),
  );
  return int.tryParse(said?.trim() ?? '') == a * b;
}
