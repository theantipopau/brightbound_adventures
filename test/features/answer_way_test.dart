import 'dart:math';

import 'package:brightbound_adventures/core/naplan/question_bank.dart';
import 'package:brightbound_adventures/core/naplan/reading_evidence.dart';
import 'package:brightbound_adventures/core/naplan/reading_items.dart';
import 'package:brightbound_adventures/features/world3d/answer_way.dart';
import 'package:flutter_test/flutter_test.dart';

BankQuestion _ask(String question, List<String> options) => (
      id: 'q',
      subject: 'numeracy',
      level: 1,
      question: question,
      options: options,
      correct: 0,
      hint: '',
      explanation: '',
    );

void main() {
  Object kind(String question, List<String> options) =>
      answerWay(_ask(question, options))['kind']!;

  test('the choices say how a question can be answered', () {
    expect(answerWay(_ask('How far?', ['496 km', '486 km', '5 km', '12 km'])),
        {'kind': 'type', 'before': '', 'after': 'km'});
    expect(answerWay(_ask('Total?', [r'$16.17', r'$16.07', r'$2', r'$3'])),
        {'kind': 'type', 'before': r'$', 'after': ''});
    expect(kind('Total?', [r'$4.60', r'$3.30', r'$2', r'$3']), 'coins');
    expect(kind('−10 + 2 = ?', ['−8', '8', '12', '−12']), 'type');
    expect(
        kind('Stop?', ['2:30 pm', '3:30 pm', '2:15 pm', '1:00 pm']), 'clock');
    expect(
        kind('In 24-hour time?', ['13:30', '1:30', '3:30', '12:30']), 'choose');
    expect(
        kind('Which word is a verb?\nThe tall tree fell.',
            ['fell', 'tall', 'tree', 'the']),
        'tap');
    expect(
        kind('Order.\n3, 1, 2', ['1, 2, 3', '3, 2, 1', '2, 1, 3', '1, 3, 2']),
        'order');
  });

  test('an answer that depends on the choices is never typed', () {
    expect(kind('Which number is even?', ['4', '3', '5', '7']), 'choose');
    expect(
        kind('Which is the best estimate of 151 × 29?',
            ['4500', '180', '450', '45 000']),
        'choose');
    expect(
        kind('Which number has 5 tens and 9 ones?', ['59', '95', '14', '69']),
        'type');
  });

  test('marked evidence is found in the text its question belongs to', () {
    final found = <String>[];
    for (var level = 1; level <= maxLevel; level++) {
      for (final item in readingSets(level).expand((set) => set)) {
        final e = evidenceIn(item.text);
        if (e == null) continue;
        found.add(e.ask);
        // Splitting the text must not lose any of it.
        final whole = item.text.split('\n\n');
        expect(e.sentences.join(' ').replaceAll('\n ', '\n').trim(),
            whole.sublist(1, whole.length - 1).join('\n\n').trim());
      }
    }
    expect(found, unorderedEquals(evidenceQuestions));
  });

  test('spelling tiles hold the word and a few letters that do not belong', () {
    final way = answerWay(_ask('Choose the correct spelling.\nA red ___.',
        ['apple', 'aple', 'appel', 'appal']));
    expect(way['kind'], 'spell');
    expect((way['items']! as List).join(), 'aaelpp');
  });

  test(
      'most maths is answered by doing something, and tiles can spell the word',
      () {
    final doing = <String, int>{}, all = <String, int>{};
    for (final skill in skillTopics.keys) {
      for (var level = 1; level <= maxLevel; level++) {
        for (final q in drawQuestions(skill,
            levelOf: (_) => level, count: 10, random: Random(level))) {
          final way = answerWay(q);
          all[q.subject] = (all[q.subject] ?? 0) + 1;
          if (way['kind'] != 'choose') {
            doing[q.subject] = (doing[q.subject] ?? 0) + 1;
          }
          final items = way['items'] as List<String>?;
          if (way['kind'] == 'spell') {
            final left = [...items!];
            expect(q.options[q.correct].split('').every(left.remove), isTrue);
          }
        }
      }
    }
    expect(doing['numeracy']! / all['numeracy']!, greaterThan(.7));
    expect(doing['reading']! / all['reading']!, greaterThan(.3));
  });
}
