import 'package:brightbound_adventures/core/data/zone_boss_data.dart';
import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/features/boss/boss_fight.dart';
import 'package:brightbound_adventures/ui/widgets/hero_sprite.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('right answers wear the boss down, wrong ones cost hearts', () {
    final fight = BossFight(level: 1);
    expect(fight.maxHearts, 3);
    fight.answer(correct: true);
    fight.answer(correct: false);
    expect(fight.bossHealth, BossFight.bossMaxHealth - 1);
    expect(fight.hearts, 2);
    fight
      ..answer(correct: false)
      ..answer(correct: false);
    expect(fight.lost, isTrue);
    fight.answer(correct: true);
    expect(fight.bossHealth, BossFight.bossMaxHealth - 1,
        reason: 'nothing happens after the battle ends');
  });

  test('star power is earned, spent once, and never heals past full', () {
    final fight = BossFight(level: 1);
    fight.useMegaHit();
    expect(fight.bossHealth, BossFight.bossMaxHealth);
    for (var i = 0; i < BossFight.powerCost; i++) {
      fight.answer(correct: true);
    }
    expect(fight.powerReady, isTrue);
    expect(fight.canHeal, isFalse, reason: 'hearts are already full');
    fight.answer(correct: false);
    fight.useHeal();
    expect(fight.hearts, 3);
    fight.useMegaHit();
    expect(fight.bossHealth, BossFight.bossMaxHealth - BossFight.powerCost,
        reason: 'the power was spent on healing');
  });

  test('levels add hearts', () {
    expect([1, 5, 10].map(BossFight.heartsFor), [3, 4, 5]);
  });

  test('every zone has its own boss with a real costume', () {
    final names = {for (final z in ZoneCatalog.zones) bossForZone(z.id).name};
    expect(names, hasLength(ZoneCatalog.zones.length));
    for (final zone in ZoneCatalog.zones) {
      final boss = bossForZone(zone.id);
      expect(CompanionCatalog.ids, contains(boss.model));
      expect(HeroSprite.wearables, contains(boss.accessoryId));
      expect(bossForZone(zone.id.replaceAll('-', '_')), same(boss));
    }
  });
}
