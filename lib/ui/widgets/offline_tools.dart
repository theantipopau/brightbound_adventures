import 'package:brightbound_adventures/core/utils/offline.dart';
import 'package:brightbound_adventures/ui/widgets/parent_tools.dart';
import 'package:flutter/material.dart';

/// Keeping the whole game on this device, and putting it on the home screen.
class OfflineTools extends StatefulWidget {
  const OfflineTools({
    super.key,
    this.look = offlineState,
    this.keep = keepOffline,
    this.drop = dropOffline,
    this.home = homeScreen,
  });

  final Future<OfflineState> Function() look;
  final Future<OfflineState> Function(void Function(double part) tell) keep;
  final Future<OfflineState> Function() drop;
  final String Function() home;

  @override
  State<OfflineTools> createState() => _OfflineToolsState();
}

class _OfflineToolsState extends State<OfflineTools> {
  OfflineState? _now;
  double? _part; // how far a download is, from 0 to 1
  bool _failed = false;

  @override
  void initState() {
    super.initState();
    _run(widget.look);
  }

  Future<void> _run(Future<OfflineState> Function() what) async {
    try {
      final now = await what();
      if (mounted) setState(() => _now = now);
    } catch (_) {
      if (mounted) setState(() => _failed = true);
    }
    if (mounted) setState(() => _part = null);
  }

  void _keep() {
    setState(() {
      _part = 0;
      _failed = false;
    });
    _run(() => widget.keep((p) {
          if (mounted) setState(() => _part = p);
        }));
  }

  @override
  Widget build(BuildContext context) {
    final whole = _now?.whole ?? false, mb = _now?.mb ?? 0, part = _part;
    final home = widget.home();
    return ToolCard(children: [
      Text(whole
          ? 'The whole game is on this device. It opens without the '
              'internet, and updates itself when there is some.'
          : 'Keep the whole game on this device for the car, a plane or slow '
              'internet.${mb > 0 ? ' It is a download of about $mb MB, so Wi-Fi is best.' : ''}'),
      const SizedBox(height: 12),
      if (part != null) ...[
        Text('${(part * 100).round()}% downloaded. Keep this page open.'),
        const SizedBox(height: 8),
        LinearProgressIndicator(
            value: part, minHeight: 10, semanticsLabel: 'Download'),
      ] else if (whole)
        OutlinedButton.icon(
          onPressed: () => _run(widget.drop),
          icon: const Icon(Icons.delete_outline),
          label: const Text('Remove the download'),
        )
      else
        FilledButton.icon(
          onPressed: _keep,
          icon: const Icon(Icons.download),
          label: Text(_failed ? 'Try again' : 'Download the game'),
        ),
      if (_failed && part == null)
        const Padding(
          padding: EdgeInsets.only(top: 8),
          child: Text('The download did not finish. Check the internet and the '
              'free space on this device. What came down so far is kept.'),
        ),
      if (home != 'done') ...[
        const Divider(height: 32),
        const Text('Home screen',
            style: TextStyle(fontWeight: FontWeight.bold)),
        const SizedBox(height: 4),
        Text(switch (home) {
          'share' => 'In Safari, tap Share, then Add to Home Screen. The home '
              'screen game keeps its own heroes and its own download. To bring '
              'a hero along, choose Save to a file below, then open that file '
              'in the home screen game.',
          'ask' => 'Put BrightBound beside your other apps. Heroes and '
              'progress stay the same.',
          _ => 'In your browser menu, look for Install or Add to Home screen.',
        }),
        if (home == 'ask') ...[
          const SizedBox(height: 8),
          OutlinedButton.icon(
            onPressed: () {
              addToHomeScreen();
              setState(() {});
            },
            icon: const Icon(Icons.add_to_home_screen),
            label: const Text('Add to home screen'),
          ),
        ],
      ],
    ]);
  }
}
