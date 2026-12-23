import 'dart:math';

import 'package:brightbound_adventures/core/naplan/question_bank.dart'
    hide writingIdeas;
import 'package:brightbound_adventures/core/naplan/question_pack.dart';
import 'package:brightbound_adventures/core/naplan/reading_evidence.dart';
import 'package:brightbound_adventures/core/naplan/reading_items.dart';
import 'package:brightbound_adventures/features/world3d/answer_way.dart';
import 'package:flutter_test/flutter_test.dart';

/// "1/2" and "0.5" are the same answer.
double? _value(String s) {
  final n = s.replaceAll('−', '-').replaceAll(RegExp(r'[ $%]'), '').split('/');
  final (top, under) = (double.tryParse(n.first), double.tryParse(n.last));
  return top == null || under == null
      ? null
      : n.length == 2
          ? top / under
          : top;
}

void main() {
  test('the pack holds what it says, and every source is known', () {
    final ids = {for (final i in packItems) i['id']};
    expect(ids, hasLength(packItems.length));
    int count(String topic) =>
        packItems.where((i) => i['topic'] == topic).length;
    // 68 as supplied, and a fifth question for each of the four texts.
    expect(packItems, hasLength(72));
    expect([count('writing'), count('reading')], [8, 20]);

    final sources = {for (final s in questionPack['sources']) s['id']};
    final texts = {for (final t in questionPack['texts']) t['id']};
    for (final i in packItems) {
      expect(sources, contains(i['source']), reason: i['id']);
      if (i['topic'] == 'reading') expect(texts, contains(i['text_id']));
      if (i['topic'] == 'writing') continue;
      final all = [i['right'], ...i['wrong']].cast<String>();
      expect(all.toSet(), hasLength(4), reason: i['id']);
      final right = _value(all.first);
      if (right != null) {
        expect(all.skip(1).map(_value), isNot(contains(right)),
            reason: '${i['id']} has two right answers');
      }
      if (!const {'reading', 'spelling', 'grammar', 'punctuation'}
          .contains(i['topic'])) {
        expect(subjectOf(i['topic']), 'numeracy', reason: i['id']);
      }
    }
    expect(packCredits, hasLength(4));
    for (final c in packCredits) {
      expect(c['licence'], 'CC BY 4.0');
      expect(c['changes'], isNotEmpty);
    }
  });

  test('children meet the pack in play', () {
    final met = <String>{};
    for (final (skill, level) in [
      for (final s in skillTopics.keys)
        for (var l = 1; l <= maxLevel; l++) (s, l),
    ]) {
      for (var seed = 0; seed < 25; seed++) {
        for (final q in drawQuestions(skill,
            levelOf: (_) => level, random: Random(seed))) {
          met.add(q.question);
          expect(answerWay(q)['kind'], isNotNull);
        }
      }
    }
    for (final i in packItems) {
      if (i['topic'] == 'writing' || i['topic'] == 'reading') continue;
      expect(met, contains(i['text']), reason: '${i['id']} is never asked');
    }
  });

  test('reading answers can be found in the text', () {
    for (final level in [1, 3, 5, 7]) {
      final set = readingSets(level).last;
      expect(set, hasLength(5));
      for (final q in set) {
        if (markedEvidence.containsKey(q.text)) {
          expect(evidenceIn(q.text), isNotNull, reason: q.text);
        }
      }
      expect(writingIdeas(level), hasLength(2));
    }
  });
}
