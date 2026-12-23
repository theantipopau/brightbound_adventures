import 'dart:io';

/// All the code of the 3D world as it ships, for tests that hold Flutter and
/// the world to the same ids and numbers.
String worldCode() => [
      for (final f in ['world', 'chunk', 'games'])
        File('web/world3d/$f.js').readAsStringSync(),
    ].join();
