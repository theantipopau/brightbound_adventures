import 'package:brightbound_adventures/core/services/index.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

const _newPlayer = 'new';

/// "Who is playing?" for families who share a device. Anybody can start as a
/// new player; only a grown-up can remove one.
Future<void> pickPlayer(BuildContext context) async {
  final players = await PlayerSaves.all();
  final full = players.length >= PlayerSaves.most;
  if (!context.mounted) return;
  final making = context.read<AvatarProvider>().avatar == null;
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
        if (!making)
          Padding(
            padding: const EdgeInsets.fromLTRB(24, 8, 24, 8),
            child: full
                ? const Text('This device is full. A grown-up can remove a '
                    'player on the Grown-ups page.')
                : FilledButton.icon(
                    style: FilledButton.styleFrom(
                        minimumSize: const Size(48, 52),
                        visualDensity: VisualDensity.standard),
                    onPressed: () => Navigator.pop(context, _newPlayer),
                    icon: const Icon(Icons.person_add_alt),
                    label: const Text('New player'),
                  ),
          ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24),
          child: TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
        ),
      ],
    ),
  );
  if (id == null) return;
  await PlayerSaves.switchTo(id == _newPlayer ? await PlayerSaves.add() : id);
  await ServiceRegistry().reload();
}
