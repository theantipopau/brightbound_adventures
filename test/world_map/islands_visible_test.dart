import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'chrome_overlap_test.dart' show pumpMap, zoneIds;

void main() {
  testWidgets('every island is fully visible once the entrance finishes',
      (tester) async {
    await pumpMap(tester, size: const Size(1366, 768));
    for (final id in zoneIds) {
      final opacity = tester.widget<Opacity>(find
          .ancestor(
            of: find.byKey(ValueKey('zone-island-$id')),
            matching: find.byType(Opacity),
          )
          .first);
      expect(opacity.opacity, 1.0, reason: '$id stayed hidden');
    }
  });
}
