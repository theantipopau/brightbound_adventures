import 'dart:io';

import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/ui/widgets/hero_sprite.dart';
import 'package:flutter/services.dart';
import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/core/services/shop_service.dart';
import 'package:brightbound_adventures/features/shop/wardrobe.dart';
import 'package:brightbound_adventures/features/world3d/hero_stage.dart';
import 'package:brightbound_adventures/features/world3d/world_home.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUp(() {
    SharedPreferences.setMockInitialValues({});
  });

  test('the catalogue makes sense', () {
    final items = ShopDatabase.allItems;
    expect({for (final i in items) i.id}, hasLength(items.length));
    for (final i in items) {
      // Sold, earned or free: never two of them.
      expect(i.starCost > 0 && i.need != null, isFalse, reason: i.id);
      if (i.category == ShopCategory.outfits ||
          i.category == ShopCategory.fur) {
        expect(i.color, matches(RegExp(r'^#[0-9A-F]{6}$')), reason: i.id);
      }
    }
    for (final o in CosmeticsLibrary.defaultOutfits) {
      expect(ShopDatabase.find(o.id)?.color, o.color);
    }
  });

  test('things for the island are saved once each and only on real spots',
      () async {
    ShopItem get(String id) => ShopDatabase.find(id)!;
    await placeAtHome(0, get('home_bench'));
    await placeAtHome(3, get('home_gum'));
    await placeAtHome(4, get('home_bench')); // moves
    await placeAtHome(homeSpots, get('home_pond'));
    await placeAtHome(1, get('accessory_cap'));
    expect(await homeThings(), {3: 'home_gum', 4: 'home_bench'});
    await placeAtHome(3, null);
    expect(await homeThings(), {4: 'home_bench'});

    // Each one has a shape in 3D.
    final js = File('web/world3d/world.js').readAsStringSync();
    for (final i in ShopDatabase.getByCategory(ShopCategory.home)) {
      expect(js, contains(RegExp('[,{]${i.id}:')));
    }
  });

  test('money reads as Australian prices', () {
    expect([0, 1, 13, 20, 45, 135].map(money),
        [r'$0.00', '5c', '65c', r'$1.00', r'$2.25', r'$6.75']);
  });

  test('a hat, glasses and a scarf go on together, two hats do not', () {
    ShopItem get(String id) => ShopDatabase.find(id)!;
    var worn = '';
    for (final id in [
      'accessory_cap',
      'accessory_sunnies',
      'accessory_scarf',
      'accessory_beanie',
    ]) {
      worn = ShopDatabase.dress(worn, get(id), on: true);
    }
    expect(worn, 'accessory_sunnies,accessory_scarf,accessory_beanie');
    worn = ShopDatabase.dress(worn, get('accessory_scarf'), on: false);
    expect(worn, 'accessory_sunnies,accessory_beanie');
  });

  test('a hero has one face, voice and cheer, and old saves get the first', () {
    ShopItem get(String id) => ShopDatabase.find(id)!;
    expect(traitOf('acc_bow', ShopCategory.looks).id, 'look_happy');
    var worn = 'acc_bow';
    for (final id in ['look_brave', 'voice_robot', 'look_sleepy']) {
      worn = ShopDatabase.dress(worn, get(id), on: true);
    }
    expect(worn, 'acc_bow,voice_robot,look_sleepy');
    final look = stageLook(
        character: 'emu',
        skinColor: '#6A5145',
        outfitId: 'outfit_adventure',
        worn: worn);
    expect(look['wears'], ['bow']);
    expect(look['outfit'], '#FF6B9D');
    expect([look['face'], look['voice'], look['joy']],
        ['sleepy', 'robot', 'hooray']);
    // Every choice but the first of its kind changes something in 3D.
    final js = File('web/world3d/world.js').readAsStringSync();
    for (final kind in ShopCategory.values.where((k) => k.isTrait)) {
      for (final item in ShopDatabase.getByCategory(kind).skip(1)) {
        expect(js, contains(RegExp('[,{]${item.id.split('_').last}:')),
            reason: item.id);
      }
    }
  });

  test('earned items come with progress and cannot be bought', () async {
    final cap = ShopDatabase.find('accessory_grad_cap')!;
    expect(cap.ownedWith({Challenge.skills: 4}), isFalse);
    expect(cap.ownedWith({Challenge.skills: 5}), isTrue);
    expect(ShopDatabase.earned(Challenge.level, 1, 3).map((i) => i.id),
        unorderedEquals(['acc_hat', 'outfit_forest']));
    expect(ShopDatabase.nextAfterLevel(1)?.id, 'acc_hat');

    final shop = ShopService();
    await shop.initialize();
    await shop.reset();
    await shop.addCoins(500);
    expect(await shop.purchaseItem(cap.id), isFalse);
    expect(shop.coins, 500);
  });

  test('shop purchase spends money and marks item as owned', () async {
    final shop = ShopService();
    await shop.initialize();
    await shop.reset();
    await shop.addCoins(50);

    final purchased = await shop.purchaseItem('accessory_glasses');

    expect(purchased, isTrue);
    expect(shop.coins, 0);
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
    expect(shop.coins, 110);
    expect(shop.isPurchased('accessory_crown'), isTrue);

    await shop.initialize();
    expect(shop.coins, 110);
  });

  test('every hero has a model, a sheet and fur colours', () {
    for (final id in CompanionCatalog.ids) {
      expect(File('web/world3d/models/$id.glb').existsSync(), isTrue,
          reason: id);
      expect(File('assets/images/heroes/$id.webp').existsSync(), isTrue,
          reason: id);
      expect(CosmeticsLibrary.characterSkinColors[id], hasLength(6),
          reason: id);
    }
  });

  test('every wearable for sale has a model, and every sheet is bundled',
      () async {
    final ids = [
      for (final i in ShopDatabase.allItems)
        if (i.category.isWorn) i.id,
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
