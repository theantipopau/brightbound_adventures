import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/core/services/parent_advice.dart';
import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/utils/save_file.dart';
import 'package:brightbound_adventures/features/world3d/world_trip.dart';
import 'package:brightbound_adventures/ui/themes/semantic_colors.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _titles = {
  'numeracy': 'Maths',
  'language': 'Spelling, grammar and punctuation',
  'reading': 'Reading',
};

/// The pale box every parent tool sits in.
class ToolCard extends StatelessWidget {
  const ToolCard({super.key, required this.children});

  final List<Widget> children;

  @override
  Widget build(BuildContext context) {
    final semantic = context.semanticColors;
    return Material(
      color: semantic.surfaceSubtle,
      borderRadius: BorderRadius.circular(16),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: DefaultTextStyle.merge(
          style: TextStyle(color: semantic.textPrimary, height: 1.4),
          child: ListTileTheme(
            textColor: semantic.textPrimary,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: children,
            ),
          ),
        ),
      ),
    );
  }
}

/// What is going well, what to try next, and something to do together.
class NextSteps extends StatelessWidget {
  const NextSteps({super.key});

  @override
  Widget build(BuildContext context) {
    final levels = context.watch<AdaptiveDifficultyService>();
    final skills = context.watch<SkillProvider>().skills.values;
    Widget line(String label, String text) => Padding(
          padding: const EdgeInsets.only(top: 6),
          child: Text.rich(TextSpan(children: [
            TextSpan(
                text: '$label ',
                style: const TextStyle(fontWeight: FontWeight.bold)),
            TextSpan(text: text),
          ])),
        );
    return ToolCard(children: [
      for (final (i, subject) in subjects.indexed) ...[
        if (i > 0) const Divider(height: 32),
        Text(_titles[subject]!,
            style: const TextStyle(fontSize: 17, fontWeight: FontWeight.bold)),
        ...() {
          final a = adviceFor(subject, levels.answersIn(subject), skills,
              levels.levelOf(subject));
          return [
            Text(a.basis),
            if (a.goingWell != null) line('Going well:', a.goingWell!),
            if (a.toTry != null) line('Try next:', a.toTry!),
            line('Away from the screen:', a.idea),
          ];
        }(),
      ],
    ]);
  }
}

/// The levels, whether they move, and a subject to see more of.
class QuestionControls extends StatelessWidget {
  const QuestionControls({super.key});

  @override
  Widget build(BuildContext context) {
    final levels = context.watch<AdaptiveDifficultyService>();
    return ToolCard(children: [
      const Text('Change a level if the questions are too easy or too hard. '
          'Levels follow the NAPLAN years. They are a guide for choosing '
          'questions, not a test result.'),
      const SizedBox(height: 8),
      for (final subject in subjects) ...[
        const SizedBox(height: 8),
        Text(_titles[subject]!),
        DropdownButton<int>(
          key: ValueKey('level-$subject'),
          isExpanded: true,
          value: levels.levelOf(subject),
          items: [
            for (var l = 1; l <= maxLevel; l++)
              DropdownMenuItem(
                value: l,
                child: Text('Year ${yearOf(l)}, '
                    '${l.isEven ? 'harder' : 'easier'} half'),
              ),
          ],
          onChanged: (l) => levels.setLevel(subject, l!),
        ),
      ],
      SwitchListTile(
        contentPadding: EdgeInsets.zero,
        title: const Text('Keep levels where they are'),
        subtitle: const Text('When this is off, levels move with the answers.'),
        value: levels.held,
        onChanged: levels.setHeld,
      ),
      const SizedBox(height: 8),
      const Text('Subject to focus on'),
      const SizedBox(height: 4),
      const Text('The arrow in the world leads to these islands first. '
          'Your child can still play the others.'),
      const SizedBox(height: 8),
      Wrap(spacing: 8, runSpacing: 8, children: [
        for (final s in [null, ...subjects])
          ChoiceChip(
            label: Text(s == null ? 'No focus' : _titles[s]!.split(',').first),
            selected: levels.focus == s,
            onSelected: (_) => levels.setFocus(s),
          ),
      ]),
    ]);
  }
}

/// Sound and reading help, kept for this child.
class PlayControls extends StatefulWidget {
  const PlayControls({super.key});

  @override
  State<PlayControls> createState() => _PlayControlsState();
}

class _PlayControlsState extends State<PlayControls> {
  bool _read = false, _trips = true;

  @override
  void initState() {
    super.initState();
    QuizPreferencesService.load().then((p) {
      if (mounted) setState(() => _read = p.autoReadQuestions);
    });
    tripsOn().then((on) {
      if (mounted) setState(() => _trips = on);
    });
  }

  @override
  Widget build(BuildContext context) {
    final audio = context.watch<AudioManager>();
    final look = context.watch<VisualAccessibilityService>();
    Widget line(String title, bool on, ValueChanged<bool> change) =>
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          title: Text(title),
          value: on,
          onChanged: change,
        );
    return ToolCard(children: [
      line('Read questions aloud', _read, (v) async {
        setState(() => _read = v);
        await (await SharedPreferences.getInstance())
            .setBool(QuizPreferencesService.autoReadQuestionsKey, v);
      }),
      line('A short trip each day', _trips, (v) async {
        setState(() => _trips = v);
        await setTrips(v);
      }),
      line('Music', audio.isMusicEnabled, (_) => audio.toggleMusic()),
      line('Sounds', audio.isSfxEnabled, (_) => audio.toggleSfx()),
      line('Easier reading spacing', look.easySpacing, look.setEasySpacing),
      line('Larger text', look.largeText, look.setLargeText),
      line('Less movement', look.reduceMotion, look.setReduceMotion),
    ]);
  }
}

/// Children on this device, moving a save, privacy and deleting it all.
class FamilyTools extends StatefulWidget {
  const FamilyTools({super.key});

  @override
  State<FamilyTools> createState() => _FamilyToolsState();
}

class _FamilyToolsState extends State<FamilyTools> {
  List<Player> _players = const [];

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final players = await PlayerSaves.all();
    if (mounted) setState(() => _players = players);
  }

  void _say(String text) =>
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(text)));

  Future<bool> _sure(String title, String text, String yes) async =>
      await showDialog<bool>(
        context: context,
        builder: (context) => AlertDialog(
          scrollable: true,
          title: Text(title),
          content: Text(text),
          actions: [
            TextButton(
                onPressed: () => Navigator.pop(context, false),
                child: const Text('Cancel')),
            FilledButton(
                onPressed: () => Navigator.pop(context, true),
                child: Text(yes)),
          ],
        ),
      ) ??
      false;

  Future<void> _play(String id) async {
    await PlayerSaves.switchTo(id);
    await ServiceRegistry().reload();
  }

  Future<void> _open() async {
    final text = await openTextFile();
    if (text == null) return;
    try {
      await PlayerSaves.import(text);
      await _load();
      _say('Added. Choose Play to switch to them.');
    } on FormatException {
      _say('That is not a BrightBound save file. Nothing was changed.');
    }
  }

  @override
  Widget build(BuildContext context) {
    final full = _players.length >= PlayerSaves.most;
    return ToolCard(children: [
      const Text('Each child has their own hero, level and progress. '
          'Everything is kept on this device.'),
      for (final p in _players)
        ListTile(
          contentPadding: EdgeInsets.zero,
          title: Text(p.name),
          subtitle: p.playing ? const Text('Playing now') : null,
          trailing: p.playing
              ? null
              : Wrap(children: [
                  TextButton(
                      onPressed: () => _play(p.id), child: const Text('Play')),
                  IconButton(
                    tooltip: 'Delete ${p.name}',
                    icon: const Icon(Icons.delete_outline),
                    onPressed: () async {
                      if (!await _sure(
                          'Delete ${p.name}?',
                          'Their hero and progress will be gone for good.',
                          'Delete')) {
                        return;
                      }
                      await PlayerSaves.remove(p.id);
                      await _load();
                    },
                  ),
                ]),
        ),
      const SizedBox(height: 8),
      Wrap(spacing: 8, runSpacing: 8, children: [
        OutlinedButton.icon(
          onPressed: full ? null : () async => _play(await PlayerSaves.add()),
          icon: const Icon(Icons.person_add_alt),
          label: const Text('Add a child'),
        ),
        if (canUseFiles) ...[
          OutlinedButton.icon(
            onPressed: () async => saveTextFile(
                'brightbound-save.json', await PlayerSaves.export()),
            icon: const Icon(Icons.download),
            label: const Text('Save to a file'),
          ),
          OutlinedButton.icon(
            onPressed: full ? null : _open,
            icon: const Icon(Icons.upload_file),
            label: const Text('Open a save file'),
          ),
        ],
      ]),
      if (canUseFiles) ...[
        const SizedBox(height: 8),
        const Text('To move to another device, save a file here and open it '
            'there. The file holds the name, age and progress of the child '
            'who is playing now.'),
      ],
      const Divider(height: 32),
      Wrap(spacing: 8, runSpacing: 8, children: [
        OutlinedButton.icon(
          onPressed: () => Navigator.pushNamed(context, '/privacy'),
          icon: const Icon(Icons.shield_outlined),
          label: const Text('Privacy'),
        ),
        OutlinedButton.icon(
          onPressed: () => Navigator.pushNamed(context, '/settings'),
          icon: const Icon(Icons.settings_outlined),
          label: const Text('All settings'),
        ),
        OutlinedButton.icon(
          style: OutlinedButton.styleFrom(
              foregroundColor: Theme.of(context).colorScheme.error),
          onPressed: () async {
            if (!await _sure(
                'Delete everything?',
                'This deletes every child, all progress, the settings and the '
                    'PIN from this device. It cannot be undone.',
                'Delete everything')) {
              return;
            }
            await PlayerSaves.eraseEverything();
            await ServiceRegistry().reload();
          },
          icon: const Icon(Icons.delete_forever_outlined),
          label: const Text('Delete everything'),
        ),
      ]),
    ]);
  }
}
