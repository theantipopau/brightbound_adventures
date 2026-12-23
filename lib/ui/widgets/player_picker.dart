import 'package:brightbound_adventures/core/services/index.dart';
import 'package:flutter/material.dart';

/// "Who is playing?" for families who share a device.
Future<void> pickPlayer(BuildContext context) async {
  final players = await PlayerSaves.all();
  if (!context.mounted) return;
  final id = await showDialog<String>(
    context: context,
    builder: (context) => SimpleDialog(
      title: const Text('Who is playing?'),
      children: [
        for (final p in players)
          SimpleDialogOption(
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
            onPressed: () => Navigator.pop(context, p.playing ? null : p.id),
            child: Row(
              children: [
                Expanded(
                    child: Text(p.name, style: const TextStyle(fontSize: 20))),
                if (p.playing) const Text('Playing now'),
              ],
            ),
          ),
      ],
    ),
  );
  if (id == null) return;
  await PlayerSaves.switchTo(id);
  await ServiceRegistry().reload();
}
