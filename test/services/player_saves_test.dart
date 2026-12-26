import 'dart:convert';
import 'dart:io';

import 'package:brightbound_adventures/core/services/index.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:hive/hive.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  late Directory dir;
  final storage = LocalStorageService();
  Box avatars() => Hive.box(LocalStorageService.avatarBoxName);
  Map<String, Object> hero(String name) => {
        'id': name,
        'name': name,
        'baseCharacter': 'koala',
        'skinColor': 'brown',
        'outfitId': 'none',
        'unlockedOutfits': ['cape'],
        'createdAt': '2026-12-01T00:00:00.000',
        'lastModified': '2026-12-01T00:00:00.000',
      };

  setUp(() async {
    dir = await Directory.systemTemp.createTemp('players');
    Hive.init(dir.path);
    for (final name in [
      LocalStorageService.skillsBoxName,
      LocalStorageService.avatarBoxName,
      LocalStorageService.progressBoxName,
      LocalStorageService.settingsBoxName,
      LocalStorageService.dailyChallengesBoxName,
      LocalStorageService.completedChallengesBoxName,
    ]) {
      await Hive.openBox(name);
    }
    SharedPreferences.setMockInitialValues({
      'parentPin': '4826',
      'coins': 12,
      'music': true,
      'volume': 1.0,
      'found': ['a', 'b'],
      'levels': '{"age":7}',
    });
    await avatars().put('current', hero('Kit'));
  });
  tearDown(() async {
    await Hive.close();
    await dir.delete(recursive: true);
  });

  test('two children keep their own games and share the PIN', () async {
    final prefs = await SharedPreferences.getInstance();
    final second = await PlayerSaves.add();
    final first = (await PlayerSaves.all()).first.id;
    await PlayerSaves.switchTo(second);
    expect(prefs.getKeys(), {'parentPin'});
    expect(avatars().isEmpty, isTrue);
    await prefs.setInt('coins', 3);
    await avatars().put('current', hero('Sam'));

    expect([for (final p in await PlayerSaves.all()) (p.name, p.playing)],
        [('Sam', true), ('Kit', false)]);
    await PlayerSaves.switchTo(first);
    expect(prefs.getInt('coins'), 12);
    expect(prefs.getBool('music'), isTrue);
    expect(prefs.getDouble('volume'), 1.0);
    expect(prefs.getStringList('found'), ['a', 'b']);
    expect((await storage.getAvatar())!.name, 'Kit');
    expect((await storage.getAvatar())!.unlockedOutfits, ['cape']);

    await PlayerSaves.remove(second);
    expect((await PlayerSaves.all()).single.name, 'Kit');
  });

  test('a new player who goes back before making a hero leaves nothing',
      () async {
    final first = (await PlayerSaves.all()).single.id;
    await PlayerSaves.switchTo(await PlayerSaves.add());
    await PlayerSaves.switchTo(first);
    expect((await PlayerSaves.all()).single.name, 'Kit');
  });

  test('changing a hero keeps the level and everything won', () async {
    final heroes = AvatarProvider()..setStorageService(storage);
    await heroes.loadAvatar();
    await heroes.addExperience(5000);
    final before = heroes.avatar!;
    await heroes.createAvatar(
        name: 'Kitty', baseCharacter: 'emu', skinColor: 'grey');
    final after = (await storage.getAvatar())!;
    expect((after.name, after.baseCharacter), ('Kitty', 'emu'));
    expect((after.id, after.level, after.experiencePoints),
        (before.id, before.level, before.experiencePoints));
    expect(after.level, greaterThan(1));
    expect(after.unlockedOutfits, before.unlockedOutfits);
  });

  test('a switch that was cut short finishes at the next start', () async {
    final prefs = await SharedPreferences.getInstance();
    final second = await PlayerSaves.import(
        (await PlayerSaves.export()).replaceAll('Kit', 'Sam'));
    await Hive.box(PlayerSaves.boxName).put('next', second);
    await prefs.clear(); // half way through
    await PlayerSaves.finishSwitch();
    expect((await PlayerSaves.all()).first.name, 'Sam');
    expect(prefs.getInt('coins'), 12);
  });

  test('a file never holds the PIN, and a wrong file changes nothing',
      () async {
    final file = await PlayerSaves.export();
    expect(file, isNot(contains('4826')));
    final odd = jsonDecode(file) as Map<String, dynamic>;
    odd['prefs']['coins'] = {'not': 'a value'};
    for (final bad in ['', 'hello', '{}', '[1]', jsonEncode(odd)]) {
      await expectLater(PlayerSaves.import(bad), throwsFormatException);
    }
    expect((await PlayerSaves.all()).length, 1);

    // A file cannot bring its own PIN either.
    final sly = jsonDecode(file) as Map<String, dynamic>;
    sly['prefs']['parentPin'] = ['s', '0000'];
    await PlayerSaves.switchTo(await PlayerSaves.import(jsonEncode(sly)));
    expect(
        (await SharedPreferences.getInstance()).getString('parentPin'), '4826');
  });

  test('deleting everything leaves nothing', () async {
    await PlayerSaves.add();
    await PlayerSaves.eraseEverything();
    expect((await SharedPreferences.getInstance()).getKeys(), isEmpty);
    expect(Hive.box(PlayerSaves.boxName).isEmpty, isTrue);
    expect(avatars().isEmpty, isTrue);
  });
}
