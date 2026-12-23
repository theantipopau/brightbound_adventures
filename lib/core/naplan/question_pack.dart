import 'dart:convert';
import 'dart:math';

import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';
import 'package:brightbound_adventures/core/naplan/question_pack_data.dart';

/// Fits the question pack to the bank: a pack year covers both of its levels.
final Map<String, dynamic> questionPack = jsonDecode(questionPackJson);

List<Map<String, dynamic>> _all(String key) =>
    (questionPack[key] as List).cast<Map<String, dynamic>>();

final List<Map<String, dynamic>> packItems = _all('items');

int _year(int level) => 3 + (level - 1) ~/ 2 * 2;

final _byTopic = <(String, int), List<Item>>{
  for (final i in packItems)
    if (i['topic'] != 'reading' && i['topic'] != 'writing')
      (i['topic'] as String, i['year'] as int): [
        for (final o in packItems)
          if (o['topic'] == i['topic'] && o['year'] == i['year'])
            (
              text: o['text'] as String,
              right: o['right'] as String,
              wrong: (o['wrong'] as List).cast<String>(),
              why: o['why'] as String,
            ),
      ],
};

/// Now and then, a question from the pack. Null leaves it to the bank.
Item? fromPack(String topic, int level, Random r) {
  final items = _byTopic[(topic, _year(level))];
  return items == null || r.nextInt(10) != 0
      ? null
      : items[r.nextInt(items.length)];
}

/// The pack's reading texts at a level, with each question laid out as in
/// `reading_items.dart`: question, right, three wrong, why, then evidence.
List<({String kind, String body, List<List<String>> questions})> packTexts(
        int level) =>
    [
      for (final t in _all('texts'))
        if (t['year'] == _year(level))
          (
            kind: t['kind'] as String,
            body: '${t['title']}\n\n${t['body']}',
            questions: [
              for (final q in packItems)
                if (q['text_id'] == t['id'])
                  [
                    q['text'],
                    q['right'],
                    ...q['wrong'] as List,
                    q['why'],
                    ...?q['evidence'] as List?,
                  ].cast<String>(),
            ],
          ),
    ];

/// Ideas for writing on paper. Nothing marks them.
List<Map<String, Object?>> writingIdeas(int level) => [
      for (final i in packItems)
        if (i['topic'] == 'writing' && i['year'] == _year(level))
          {'kind': i['skill'], 'text': i['text'], 'check': i['checklist']},
    ];

/// The open-licence sources, for the credits.
List<Map<String, dynamic>> get packCredits => [
      for (final s in _all('sources'))
        if (s.containsKey('attribution')) s,
    ];
