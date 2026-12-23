import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/models/skill_database.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/ui/themes/index.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

/// Today's three small goals, and how far along each one is.
class DailyChallengeScreen extends StatelessWidget {
  const DailyChallengeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final daily = context.watch<DailyChallengeService>();
    final text = Theme.of(context).textTheme;
    return Scaffold(
      appBar: AppBar(title: const Text('Daily challenges')),
      body: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 640),
          child: ListView(
            padding: const EdgeInsets.all(16),
            children: [
              Text(
                '${daily.todaysCompletionCount} of '
                '${daily.todaysChallenges.length} done today',
                style: text.headlineSmall,
              ),
              const SizedBox(height: 4),
              Text(
                'Right answers in quests count by themselves. '
                'There are three new challenges every day.',
                style: text.bodyLarge,
              ),
              const SizedBox(height: 16),
              for (final c in daily.todaysChallenges) _Challenge(c),
            ],
          ),
        ),
      ),
    );
  }
}

class _Challenge extends StatelessWidget {
  const _Challenge(this.challenge);

  final DailyChallenge challenge;

  @override
  Widget build(BuildContext context) {
    final c = challenge;
    final colours = context.semanticColors;
    final skill = SkillDatabase.getSkillById(c.skillId)?.name;
    final count = c.currentProgress.clamp(0, c.targetScore);
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: () =>
            Navigator.pushNamed(context, '/${c.zoneId.replaceAll('_', '-')}'),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Row(
            children: [
              ExcludeSemantics(
                child: Text(c.emoji, style: const TextStyle(fontSize: 32)),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(c.title,
                        style: Theme.of(context).textTheme.titleLarge),
                    Text(skill == null
                        ? c.description
                        : '${c.description} in $skill'),
                    const SizedBox(height: 8),
                    LinearProgressIndicator(
                      value: c.progressPercent,
                      minHeight: 8,
                      borderRadius: BorderRadius.circular(4),
                      color: colours.correctFeedbackBorder,
                      backgroundColor: colours.divider,
                    ),
                    const SizedBox(height: 4),
                    Text(c.isCompleted
                        ? 'Done! $count of ${c.targetScore}'
                        : '$count of ${c.targetScore}'),
                  ],
                ),
              ),
              const SizedBox(width: 12),
              Icon(
                c.isCompleted
                    ? Icons.check_circle_rounded
                    : Icons.chevron_right_rounded,
                color: c.isCompleted
                    ? colours.correctFeedbackBorder
                    : colours.textSecondary,
                size: 32,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
