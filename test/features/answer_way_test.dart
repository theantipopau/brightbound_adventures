import 'dart:math';

import 'package:brightbound_adventures/core/naplan/language_forms.dart';
import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';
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

  test('numbers are built with blocks, scales and equal rows', () {
    expect(kind('Which number has 5 tens and 7 ones?', ['57', '75', '5', '7']),
        'blocks');
    expect(
        kind('Which number has 5 tens?', ['5000 000', '5', '7', '1']), 'type');
    expect(
        answerWay(
            _ask('13 − ___ = 7\nWhat is missing?', ['6', '20', '7', '5'])),
        {'kind': 'scales', 'left': 7, 'right': 13});
    expect(
        answerWay(_ask(
            '18 socks are put into groups of 3. How many groups are there?',
            ['6', '15', '21', '5']))['row'],
        'A group of 3 in each row');
    expect(kind('129 ÷ 3 = ?', ['43', '33', '34', '42']), 'type');

    final built = <Object?, int>{};
    for (final topic in numeracyTopics.keys) {
      for (var level = 1; level <= maxLevel; level++) {
        for (var seed = 0; seed < 60; seed++) {
          final item = numeracyTopics[topic]!(level, Random(seed));
          final way = answerWay(_ask(item.text, [item.right, ...item.wrong]));
          final right = int.tryParse(item.right.replaceAll(' ', ''));
          if (way case {'left': final int a, 'right': final int b}) {
            expect(a + right!, b, reason: item.text);
          } else if (way case {'each': final int e, 'total': final int t}) {
            expect(e * right!, t, reason: item.text);
          } else if (way['kind'] != 'blocks') {
            continue;
          }
          built[way['kind']] = (built[way['kind']] ?? 0) + 1;
        }
      }
    }
    expect(built.keys, containsAll(['blocks', 'scales', 'array']));
    expect(built.values.every((n) => n > 50), isTrue, reason: '$built');
  });

  test('a number line is dragged to the named number', () {
    for (final topic in ['number', 'fractions']) {
      for (var level = 1; level <= maxLevel; level++) {
        final deck = [
          for (var seed = 0; seed < 300; seed++)
            numeracyTopics[topic]!(level, Random(seed)),
        ].where((i) => i.text.startsWith('A number line'));
        expect(deck.length, greaterThan(20), reason: '$topic $level');
        for (final item in deck) {
          final way = answerWay(_ask(item.text, [item.right, ...item.wrong]));
          expect(way['kind'], 'line', reason: item.text);
          expect(way['ask'], 'Put ${item.right} on the number line.');
          expect(way['at'], inExclusiveRange(0, way['steps']! as int));
          expect(item.wrong, hasLength(3), reason: item.text);
        }
      }
    }
  });

  test('data is drawn as a graph with every number in it', () {
    var bars = 0, pictures = 0;
    for (var level = 1; level <= 6; level++) {
      for (var seed = 0; seed < 200; seed++) {
        final item = numeracyTopics['data']!(level, Random(seed));
        final way = answerWay(_ask(item.text, [item.right, ...item.wrong]));
        if (way['chart'] case final Map<String, Object> chart) {
          final rows = chart['rows']! as List<List<Object>>;
          expect(rows, hasLength(4), reason: item.text);
          expect(item.text, contains('${rows.last.first}: ${rows.last.last}'));
          expect(item.text, endsWith('\n\n${way['ask']}'));
          expect(way['kind'], anyOf('bars', 'type'));
          if (way['kind'] == 'bars') bars++;
          if (chart['key'] != '') pictures++;
        } else {
          expect(item.text, isNot(contains('\n\n')));
        }
      }
    }
    expect(bars, greaterThan(50));
    expect(pictures, greaterThan(20));
  });

  test('shape, angle, measuring and chance questions are drawn', () {
    final drawn = <String, int>{};
    for (final topic in ['shape', 'fractions', 'measurement', 'chance']) {
      for (var level = 1; level <= maxLevel; level++) {
        for (var seed = 0; seed < 300; seed++) {
          final item = numeracyTopics[topic]!(level, Random(seed));
          final way = answerWay(_ask(item.text, [item.right, ...item.wrong]));
          if (way['kind'] == 'turn') {
            drawn.update('turn', (n) => n + 1, ifAbsent: () => 1);
          }
          if (way['picture'] case final Map<String, Object> picture) {
            drawn.update(picture['draw']! as String, (n) => n + 1,
                ifAbsent: () => 1);
            // Every number in the picture is one the question gives.
            for (final n in RegExp(r'\d+').allMatches('${picture['says']}')) {
              expect(item.text, contains(n[0]!), reason: item.text);
            }
          }
        }
      }
    }
    expect(
        drawn.keys,
        unorderedEquals([
          'shape', 'angle', 'cross', 'parallel', 'triangle', 'bars', 'pie', //
          'rect', 'height', 'right', 'circle', 'ruler', 'clips', 'bag', 'turn',
        ]));
  });

  test('a map move is tapped on the grid', () {
    final way = answerWay(_ask(
        'A map has letters across the bottom and numbers up the side. '
        'You are at D2. You move 2 right and 3 up. Where are you?',
        ['F5', 'F1', 'E5', 'D5']));
    expect(way, {
      'kind': 'grid',
      'ask': 'You are at D2. You move 2 right and 3 up. Where are you?',
      'at': 'D2',
    });
  });

  test('grammar, marks and meanings are answered by doing', () {
    final fix = answerWay(_ask('Which sentence is punctuated correctly?', [
      '"We won!" shouted Leo.',
      '"We won! shouted Leo."',
      '"We won"! Shouted Leo.',
      'We won! "shouted Leo."',
    ]));
    expect(fix['kind'], 'fix');
    expect(fix['ask'], 'Fix this sentence.');
    expect(fix['marks'], ['.', '!']);
    expect(fix['apostrophe'], isFalse);
    final owner = answerWay(_ask('Which shows the tail of one dog?',
        ["the dog's tail", "the dogs' tail", 'the dogs tail']));
    expect((owner['apostrophe'], owner['capital']), (true, false));
    expect(owner['marks'], isEmpty);
    // Different words cannot be repaired with marks alone.
    expect(
        kind('Which sentence is correct?', ['We are in.', 'We is in.', 'No.']),
        'choose');
    expect(
        kind('Match each word to its opposite.', [
          'big – small, wet – dry, hot – cold',
          'big – dry, wet – small, hot – cold'
        ]),
        'match');
    expect(
        answerWay(_ask(
            'Which sentence says this in the active voice?\n'
            'The song was sung by the choir.',
            ['The choir sang the song.']))['items'],
        ['by', 'choir', 'sang', 'song', 'sung', 'the', 'the', 'was']);
  });

  test('sentences to order always start somewhere else', () {
    for (var seed = 0; seed < 300; seed++) {
      final item =
          languageTopics['sequence']!(1 + seed % maxLevel, Random(seed));
      final way = answerWay(_ask(item.text, [item.right, ...item.wrong]));
      expect(way['kind'], 'events');
      expect(item.right, isNot(startsWith('A')));
      expect({...way['items']! as List}, hasLength(4));
    }
  });

  test('an answer that depends on the choices is never typed', () {
    expect(kind('Which number is even?', ['4', '3', '5', '7']), 'choose');
    expect(
        kind('Which is the best estimate of 151 × 29?',
            ['4500', '180', '450', '45 000']),
        'choose');
    expect(
        kind('Which number has 5 tens and 9 ones?', ['59', '95', '14', '69']),
        'blocks');
  });

  test('marked evidence is found in the text its question belongs to', () {
    final found = <String>[];
    for (var level = 1; level <= maxLevel; level++) {
      for (final item in readingSets(level).expand((set) => set)) {
        final e = evidenceIn(item.text);
        final marked = markedEvidence.containsKey(item.text);
        if (marked) expect(e, isNotNull, reason: item.text.split('\n').last);
        if (e == null) continue;
        if (!marked) found.add(e.ask);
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
    expect(way['ask'], 'Spell the missing word.\nA red ___.');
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
    expect(doing['language']! / all['language']!, greaterThan(.5));
    expect(doing['reading']! / all['reading']!, greaterThan(.3));
  });
}
