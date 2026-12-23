import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// What the child has put on their own island, saved as `spot:item`.
const _key = 'world3d_home';

/// How many spots `tool/world3d/layout.js` has.
const homeSpots = 10;

/// The item on each spot that has one.
Future<Map<int, String>> homeThings() async {
  final saved =
      (await SharedPreferences.getInstance()).getStringList(_key) ?? const [];
  return {
    for (final row in saved)
      if (row.split(':') case [final spot, final id])
        if (int.tryParse(spot) case final k?
            when k >= 0 &&
                k < homeSpots &&
                ShopDatabase.find(id)?.category == ShopCategory.home)
          k: id,
  };
}

/// Puts [item] on [spot], or clears the spot. There is one of each item, so it
/// leaves any spot it was on before.
Future<void> placeAtHome(int spot, ShopItem? item) async {
  if (spot < 0 || spot >= homeSpots) return;
  if (item != null && item.category != ShopCategory.home) return;
  final things = await homeThings()
    ..remove(spot)
    ..removeWhere((_, id) => id == item?.id);
  if (item != null) things[spot] = item.id;
  await (await SharedPreferences.getInstance()).setStringList(
      _key, [for (final e in things.entries) '${e.key}:${e.value}']);
}
