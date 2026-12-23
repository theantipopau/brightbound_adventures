import 'package:brightbound_adventures/core/models/skill.dart';
import 'package:brightbound_adventures/core/naplan/question_bank.dart';

/// Fewer answers than this say too little to give advice on.
const enoughAnswers = 10;

/// What to tell a parent about one subject. Each line is a single sentence.
class ParentAdvice {
  const ParentAdvice({
    required this.basis,
    required this.idea,
    this.goingWell,
    this.toTry,
  });

  /// How many answers this rests on.
  final String basis;
  final String? goingWell;
  final String? toTry;

  /// Something to do together, away from the screen.
  final String idea;
}

/// [answers] are the last ones in [subject]. [skills] are all the child's
/// skills. [level] picks an idea that suits their year.
ParentAdvice adviceFor(
    String subject, List<bool> answers, Iterable<Skill> skills, int level) {
  final n = answers.length, right = answers.where((a) => a).length;
  final idea = _ideas[subject]![((level - 1) ~/ 2).clamp(0, 3)];
  if (n < enoughAnswers) {
    return ParentAdvice(
      basis: n == 0
          ? 'No answers yet. Advice starts after $enoughAnswers.'
          : 'Only $n ${n == 1 ? 'answer' : 'answers'} so far. Advice starts '
              'after $enoughAnswers.',
      idea: idea,
    );
  }
  final practised = skills
      .where((s) => s.attempts > 0 && subjectOfSkill(s.id) == subject)
      .toList()
    ..sort((a, b) => b.accuracy.compareTo(a.accuracy));
  final best = practised.firstOrNull, last = practised.lastOrNull;
  final share = right / n;
  return ParentAdvice(
    basis: 'Based on the last $n answers: $right right.',
    goingWell: best != null && best.accuracy >= 0.7
        ? '${best.name} is a strength.'
        : share >= 0.6
            ? 'Most answers are right the first time.'
            : 'They keep having a go at hard questions.',
    toTry: last != null && last.accuracy < 0.7 && last.id != best?.id
        ? 'Practise ${last.name} next.'
        : share >= 0.85
            ? 'They may be ready for harder questions.'
            : share < 0.5
                ? 'These questions may be too hard. Try an easier level.'
                : 'Keep going at this level.',
    idea: idea,
  );
}

/// One idea for each year: 3, 5, 7 and 9.
const _ideas = {
  'numeracy': [
    'Let them pay with coins at a shop and work out the change.',
    'Cook together, and ask them to double or halve the recipe.',
    'Compare two sizes of a grocery item and find the cheaper one per 100 g.',
    'Look at a sale sign together and work out the price after the discount.',
  ],
  'language': [
    'Play I spy with the sounds that words start or end with.',
    'Ask them to write the shopping list, then check the spelling together.',
    'Find a sign or menu with a mistake in it and talk about how to fix it.',
    'Ask them to write a short message to a business and make every word count.',
  ],
  'reading': [
    'Read a picture book together and stop to guess what happens next.',
    'Ask why a character did something, and which words told them so.',
    'Read a short news story together and find one fact and one opinion.',
    'Read two reviews of the same thing and talk about why they differ.',
  ],
};
