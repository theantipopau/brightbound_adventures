import 'package:brightbound_adventures/core/models/companion_catalog.dart';
import 'package:brightbound_adventures/features/world3d/answer_way.dart';
import 'package:brightbound_adventures/features/world3d/world_finds.dart';
import 'package:brightbound_adventures/features/world3d/world_garden.dart';
import 'package:brightbound_adventures/features/world3d/world_visitor.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  test('visitors and their puzzles are whole', () {
    expect({for (final v in visitors) v.name}, hasLength(visitors.length));
    for (final v in visitors) {
      expect(CompanionCatalog.ids, contains(v.model));
      expect(v.place, contains(', '));
    }
    for (final year in [3, 5, 7, 9]) {
      final rows = visitorPuzzles[year]!.trim().split('\n');
      // Not a multiple of the visitors, so a second round brings new puzzles.
      expect(rows, hasLength(14));
      for (var i = 0; i < rows.length; i++) {
        expect(rows[i].split('|'), hasLength(7), reason: rows[i]);
        final q = visitorPuzzle(i, year);
        expect(q.options.toSet(), hasLength(4), reason: q.question);
        expect(q.options[q.correct], rows[i].split('|')[1]);
        expect(answerWay(q)['kind'], anyOf('choose', 'type', 'coins', 'clock'),
            reason: q.question);
      }
    }
  });

  test('a missed day costs nothing and one day counts once', () async {
    expect(await visitorsHelped('2027-01-01'), (0, false));
    await helpVisitor('2027-01-01');
    await helpVisitor('2027-01-01');
    expect(await visitorsHelped('2027-01-01'), (1, true));
    expect(visitorMessage(1, true)['name'], visitors.first.name);
    // A week later the very next visitor comes.
    final (helped, today) = await visitorsHelped('2027-01-08');
    expect((helped, today), (1, false));
    expect(visitorMessage(helped, today)['name'], visitors[1].name);
    expect(postcards(99), hasLength(visitors.length));
  });

  test('plants grow by the day, and old quests are already in flower',
      () async {
    final monday = DateTime(2027, 10, 1, 18);
    const old = ['word-woods', 'word-woods'];
    await plant('word-woods', old, monday);
    await plant('math-facts', old, monday);
    expect(await gardens(old, monday), {
      'word-woods': [3, 0],
      'math-facts': [0],
    });
    List<int> on(int day) => [growth('2027-10-01', DateTime(2027, 10, day))];
    expect([...on(2), ...on(4), ...on(5)], [1, 2, 3]); // over daylight saving
    for (var i = 0; i < 9; i++) {
      await plant('math-facts', old, monday);
    }
    expect((await gardens(old, monday))['math-facts'], hasLength(gardenSize));
  });

  test('a rare animal is kept once, and parents set the rest time', () async {
    expect(await findRare('word-woods'), isTrue);
    expect(await findRare('word-woods'), isFalse);
    expect(await rareFound(), ['word-woods']);
    expect(restChoices, contains(await restMinutes()));
    await setRestMinutes(0);
    expect(await restMinutes(), 0);
  });
}
