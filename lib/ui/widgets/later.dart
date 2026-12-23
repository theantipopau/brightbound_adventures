import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/utils/boot_screen.dart';
import 'package:flutter/material.dart';

/// A screen whose code downloads when somebody opens it, with the questions
/// it may ask.
class Later extends StatefulWidget {
  const Later(this.load, this.screen, {super.key});

  final Future<void> Function() load;
  final Widget Function() screen;

  @override
  State<Later> createState() => _LaterState();
}

class _LaterState extends State<Later> {
  late final Future<void> _here = Future.wait([widget.load(), loadQuestions()]);

  @override
  Widget build(BuildContext context) => FutureBuilder(
        future: _here,
        builder: (context, now) {
          if (now.hasError) return const _Stuck();
          if (now.connectionState == ConnectionState.done) {
            return widget.screen();
          }
          return const Scaffold(
            body: Center(
              child: CircularProgressIndicator(semanticsLabel: 'Loading'),
            ),
          );
        },
      );
}

class _Stuck extends StatelessWidget {
  const _Stuck();

  @override
  Widget build(BuildContext context) {
    hideBootScreen();
    return Scaffold(
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text('This page did not load',
                  textAlign: TextAlign.center,
                  style: Theme.of(context).textTheme.headlineSmall),
              const SizedBox(height: 12),
              const Text(
                'Check the internet, then try again. Your progress is saved.',
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 24),
              // A fresh page also helps when the game was updated meanwhile.
              FilledButton(
                  onPressed: () => reloadPage(),
                  child: const Text('Try again')),
              if (Navigator.canPop(context))
                TextButton(
                    onPressed: () => Navigator.pop(context),
                    child: const Text('Go back')),
            ],
          ),
        ),
      ),
    );
  }
}
