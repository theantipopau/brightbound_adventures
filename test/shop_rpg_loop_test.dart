import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/ui/widgets/hero_sprite.dart';
import 'package:flutter/services.dart';
import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/core/services/shop_service.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUp(() {
    SharedPreferences.setMockInitialValues({});
  });

  test('shop outfit rewards have matching avatar outfit visuals', () {
    final avatarOutfitIds =
        CosmeticsLibrary.defaultOutfits.map((outfit) => outfit.id).toSet();
    final shopOutfitIds = ShopDatabase.getByCategory(ShopCategory.outfits)
        .map((item) => item.id)
        .toSet();

    expect(avatarOutfitIds.containsAll(shopOutfitIds), isTrue);
  });

  test('shop purchase spends stars and marks item as owned', () async {
    final shop = ShopService();
    await shop.initialize();
    await shop.reset();
    await shop.addStars(50);

    final purchased = await shop.purchaseItem('accessory_glasses');

    expect(purchased, isTrue);
    expect(shop.starBalance, 0);
    expect(shop.isPurchased('accessory_glasses'), isTrue);
  });

  test('retired boosts are refunded exactly once', () async {
    SharedPreferences.setMockInitialValues({
      'star_balance': 10,
      'purchased_items': ['special_xp_boost', 'accessory_crown'],
      'purchased_items_data': '{}',
    });
    final shop = ShopService();
    await shop.initialize();
    expect(shop.starBalance, 110);
    expect(shop.isPurchased('accessory_crown'), isTrue);

    await shop.initialize();
    expect(shop.starBalance, 110);
  });

  test('every wearable for sale has a model, and every sheet is bundled',
      () async {
    final ids = [
      ...ShopDatabase.getByCategory(ShopCategory.avatarAccessories)
          .map((i) => i.id),
      ...CosmeticsLibrary.defaultAccessories.map((a) => a.id),
    ];
    for (final id in ids) {
      expect(HeroSprite.wearables, contains(id));
    }
    for (final name in [
      ...CompanionCatalog.ids,
      ...HeroSprite.wearables.values,
    ]) {
      final data = await rootBundle.load('assets/images/heroes/$name.webp');
      expect(data.lengthInBytes, greaterThan(0), reason: name);
    }
  });
}
