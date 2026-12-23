import 'dart:math';

import 'package:brightbound_adventures/core/models/skill_database.dart';
import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/naplan/question_hint.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('a hint fits the question, not just its topic', () {
    expect(hintFor('How many months are in one year?', 'time'),
        'Picture a calendar or a clock.');
    expect(hintFor('Leo starts at 1:45 pm. What time does Leo stop?', 'time'),
        contains('next whole hour'));
    // The same words mean different things to maths and to English.
    expect(
        hintFor('Which word is a noun?\nThe cat ran round 2 trees.', 'grammar'),
        contains('name of'));
    expect(hintFor('What does "tiny" mean?', 'vocabulary'),
        isNot(contains('Add them')));
    expect(hintFor('Round 3.14 to one decimal place.', 'number'),
        contains('digit just to the right'));
  });

  test('no hint gives the answer away, and every question has one', () {
    final random = Random(3), told = <String>[];
    for (final skill in SkillDatabase.getAllSkills()) {
      for (var level = 1; level <= maxLevel; level++) {
        for (final q in drawQuestions(skill.id,
            levelOf: (_) => level, count: 12, singles: true, random: random)) {
          expect(q.hint, matches(r'[.?]$'));
          final right = q.options[q.correct];
          // A long answer, or one with a unit, could only be there on purpose.
          final shown = RegExp('(^|[^\\w.])${RegExp.escape(right)}(\$|[^\\w.])',
              caseSensitive: false);
          // Small counts and tiny words turn up by chance.
          if (right.length > 3 && shown.hasMatch(q.hint)) {
            told.add('${q.question} -> $right: ${q.hint}');
          }
        }
      }
    }
    expect(told.toSet(), isEmpty);
  });

  test('younger children are asked in plainer words', () {
    const text = 'Which word is closest in meaning to "big"?';
    expect(plainly(text, 2), 'Which word means nearly the same as "big"?');
    expect(plainly(text, 7), text);
  });
}
