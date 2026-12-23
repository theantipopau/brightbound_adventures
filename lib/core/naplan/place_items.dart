import 'dart:math';

import 'package:brightbound_adventures/core/naplan/numeracy_items.dart';

// What the question files for the reef, the red centre and other places share.

int within(Random r, int low, int high) => low + r.nextInt(high - low + 1);
T oneOf<T>(Random r, List<T> from) => from[r.nextInt(from.length)];

/// Three different wrong answers, none of them right.
Item placeItem(String text, String right, List<String> wrong, String why) => (
      text: text,
      right: right,
      wrong: ({...wrong}..remove(right)).take(3).toList(),
      why: why,
    );

/// Whole answers with near misses to fill any gaps.
Item wholeItem(String text, int right, List<int> wrong, String why,
        [String unit = '']) =>
    placeItem(
      text,
      '$right$unit',
      [
        for (final w in [...wrong, right + 1, right + 2, right + 3])
          if (w > 0) '$w$unit',
      ],
      why,
    );

/// 3.5 and 12, never 3.50 or 12.0.
String tidy(int hundredths) {
  final s = (hundredths / 100).toStringAsFixed(2);
  return s.replaceFirst(RegExp(r'\.?0+$'), '');
}

/// A temperature, with a real minus sign.
String degrees(int t) => '${t < 0 ? '−${-t}' : t} °C';

/// Temperatures, where wrong answers may be below zero.
Item tempItem(String text, int right, List<int> wrong, String why) => placeItem(
      text,
      degrees(right),
      [
        for (final w in [...wrong, right + 1, right - 2, right + 3]) degrees(w)
      ],
      why,
    );
