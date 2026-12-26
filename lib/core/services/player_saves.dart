import 'dart:convert';

import 'package:brightbound_adventures/core/services/local_storage_service.dart';
import 'package:flutter/foundation.dart';
import 'package:hive/hive.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:uuid/uuid.dart';

/// A child who plays on this device.
typedef Player = ({String id, String name, String hero, bool playing});

/// Keeps each child's game apart.
///
/// Everything the game knows about a child is in the preferences and a few
/// Hive boxes, so a whole game packs into one piece of JSON. The child who is
/// playing uses the live copy. Everyone else waits here, packed. The same JSON
/// is the file a parent moves to another device.
class PlayerSaves {
  static const boxName = 'players';
  static const most = 8;

  /// Shared by the whole device: not packed, and kept when children change.
  static const _device = {'parentPin'};
  static const _boxes = [
    LocalStorageService.skillsBoxName,
    LocalStorageService.avatarBoxName,
    LocalStorageService.progressBoxName,
    LocalStorageService.settingsBoxName,
    LocalStorageService.dailyChallengesBoxName,
    LocalStorageService.completedChallengesBoxName,
  ];
  static const _next = 'next', _current = 'current', _save = 'save:';

  static Future<Box> _open() => Hive.openBox(boxName);

  /// Everyone on this device, the child who is playing first.
  static Future<List<Player>> all() async {
    final box = await _open();
    final now = _idNow(box);
    Player of(String id, Object? avatar) => (
          id: id,
          name: avatar is Map ? '${avatar['name']}' : 'New player',
          hero: avatar is Map ? '${avatar['baseCharacter']}' : 'bear',
          playing: id == now,
        );
    return [
      of(now, Hive.box(LocalStorageService.avatarBoxName).get('current')),
      for (final key in box.keys.cast<String>())
        if (key.startsWith(_save) && key != '$_save$now')
          of(key.substring(_save.length), _avatarIn(jsonDecode(box.get(key)))),
    ];
  }

  static String _idNow(Box box) => box.get(_current) as String? ?? 'first';

  /// The playing child's game, ready for a file. It never holds the PIN.
  static Future<String> export() async => jsonEncode(await _pack());

  /// Adds a child from a file, beside those already here, and returns the id.
  /// Throws a [FormatException] when the file is not one of ours.
  static Future<String> import(String text) async => _add(_read(text));

  /// Adds a child who has not made a hero yet.
  static Future<String> add() => _add({});

  static Future<String> _add(Map<String, Object?> save) async {
    if ((await all()).length >= most) throw StateError('too many players');
    final id = const Uuid().v4();
    await (await _open()).put('$_save$id', jsonEncode(save));
    return id;
  }

  /// Puts the playing child away and brings [id] out. The game must reload.
  static Future<void> switchTo(String id) async {
    final box = await _open();
    final now = _idNow(box);
    if (id == now || !box.containsKey('$_save$id')) return;
    // Somebody who never made a hero has nothing to keep.
    if (Hive.box(LocalStorageService.avatarBoxName).get('current') != null) {
      await box.put('$_save$now', jsonEncode(await _pack()));
    }
    // From here a closed tab is safe: the next start finishes the job.
    await box.put(_next, id);
    await finishSwitch();
  }

  /// Runs at every start, in case the last switch was cut short.
  static Future<void> finishSwitch() async {
    final box = await _open();
    final id = box.get(_next) as String?;
    if (id == null) return;
    final save = box.get('$_save$id') as String?;
    if (save != null) {
      await _unpack(jsonDecode(save) as Map<String, dynamic>);
      await box.put(_current, id);
    }
    await box.delete(_next);
    await box.delete('$_save$id');
  }

  /// Removes a child who is not playing.
  static Future<void> remove(String id) async =>
      (await _open()).delete('$_save$id');

  /// Leaves nothing on this device: every child, every setting and the PIN.
  static Future<void> eraseEverything() async {
    await (await _open()).clear();
    for (final name in _boxes) {
      await Hive.box(name).clear();
    }
    final prefs = await SharedPreferences.getInstance();
    await prefs.reload();
    await prefs.clear();
  }

  static Future<Map<String, Object?>> _pack() async {
    final prefs = await SharedPreferences.getInstance();
    // The 3D world writes its play time beside these.
    await prefs.reload();
    return {
      'game': 'BrightBound Adventures',
      'version': 1,
      'prefs': {
        for (final key in prefs.getKeys())
          if (!_device.contains(key)) key: _typed(prefs.get(key)),
      },
      'boxes': {
        for (final name in _boxes)
          name: {
            for (final e in Hive.box(name).toMap().entries) '${e.key}': e.value,
          },
      },
    };
  }

  /// A browser cannot tell 1 from 1.0 in JSON, so each value names its type.
  static List<Object?> _typed(Object? value) => [
        switch (value) {
          bool() => 'b',
          String() => 's',
          int() => 'i',
          double() => 'd',
          _ => 'l',
        },
        value,
      ];

  static Future<void> _unpack(Map<String, dynamic> save) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.reload();
    for (final key in prefs.getKeys().toList()) {
      if (!_device.contains(key)) await prefs.remove(key);
    }
    for (final MapEntry(:key, :value)
        in (save['prefs'] as Map? ?? const {}).entries) {
      if (_device.contains(key)) continue;
      await switch (value) {
        ['b', final bool v] => prefs.setBool(key, v),
        ['s', final String v] => prefs.setString(key, v),
        ['i', final num v] => prefs.setInt(key, v.toInt()),
        ['d', final num v] => prefs.setDouble(key, v.toDouble()),
        ['l', final List v] => prefs.setStringList(key, v.cast<String>()),
        _ => Future<bool>.value(false),
      };
    }
    for (final name in _boxes) {
      final box = Hive.box(name);
      await box.clear();
      if ((save['boxes'] as Map?)?[name] case final Map values) {
        await box.putAll(values);
      }
    }
  }

  static Object? _avatarIn(Object? save) => switch (save) {
        {'boxes': {LocalStorageService.avatarBoxName: {'current': final a}}} =>
          a,
        _ => null,
      };

  /// Checks a file from outside before any of it is kept.
  static Map<String, Object?> _read(String text) {
    const wrong = FormatException('not a BrightBound save');
    if (text.length > 5 * 1024 * 1024) throw wrong;
    final Object? save;
    try {
      save = jsonDecode(text);
    } catch (_) {
      throw wrong;
    }
    if (save
        case {
          'game': 'BrightBound Adventures',
          'version': 1,
          'prefs': final Map prefs,
          'boxes': final Map boxes,
        }) {
      final avatar = _avatarIn(save);
      final whole = avatar is Map &&
          avatar['id'] is String &&
          avatar['name'] is String &&
          (avatar['name'] as String).length <= 40 &&
          avatar['baseCharacter'] is String &&
          DateTime.tryParse('${avatar['createdAt']}') != null &&
          DateTime.tryParse('${avatar['lastModified']}') != null &&
          prefs.values.every((v) => switch (v) {
                ['b', bool()] || ['s', String()] => true,
                ['i', num()] || ['d', num()] => true,
                ['l', final List v] => v.every((x) => x is String),
                _ => false,
              }) &&
          boxes.values.every((v) => v is Map);
      if (whole) return {'prefs': prefs, 'boxes': boxes};
    }
    throw wrong;
  }
}

/// Goes up each time a different game is loaded, which rebuilds the whole app.
final gameLoads = ValueNotifier(0);
