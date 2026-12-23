import 'package:flutter/material.dart';

/// What the game keeps, in words a child can follow. It must match the app
/// and `website/privacy.html`.
class PrivacyScreen extends StatelessWidget {
  const PrivacyScreen({super.key});

  static const parts = [
    (
      'Your game stays with you',
      'Your hero, your stars and your answers are kept on this device. '
          'We cannot see them.'
    ),
    (
      'What we keep here',
      'We keep the name you type, the age you pick, your hero, and how your '
          'questions went. It helps the game choose questions that suit you.'
    ),
    (
      'What we never do',
      'There are no ads. There is no chat. Nobody follows what you do, and '
          'you never need an account.'
    ),
    (
      'Use a nickname',
      'You do not need your real name. A made-up name is great.'
    ),
    (
      'You can delete it',
      'A grown-up can delete everything in the Parent Dashboard. '
          'It is gone straight away, and nobody can bring it back.'
    ),
    (
      'For grown-ups',
      'Cloudflare sends the game to your device, and Google sends some fonts. '
          'Like any website, they see your IP address and browser type. '
          'We send them nothing your child types or answers. '
          'Read aloud uses a voice on the device when there is one. '
          'A save file holds the name, age and progress of one child, so keep '
          'it somewhere safe.'
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    return Scaffold(
      appBar: AppBar(title: const Text('Your privacy')),
      body: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 640),
          child: ListView(
            padding: const EdgeInsets.fromLTRB(20, 12, 20, 32),
            children: [
              for (final (title, body) in parts) ...[
                Semantics(
                    header: true, child: Text(title, style: text.titleLarge)),
                const SizedBox(height: 4),
                Text(body, style: text.bodyLarge),
                const SizedBox(height: 20),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
