import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/features/world3d/world_finds.dart';
import 'package:brightbound_adventures/features/world3d/world_games.dart';
import 'package:brightbound_adventures/features/world3d/world_places.dart';
import 'package:brightbound_adventures/features/world3d/world_trip.dart';
import 'package:brightbound_adventures/ui/screens/boss_battle_screen.dart';
import 'package:brightbound_adventures/ui/widgets/hero_sprite.dart';
import 'package:flutter/widgets.dart';
import 'package:provider/provider.dart';

/// How far the child is towards every item that is earned, not sold.
Future<ChallengeProgress> challengeProgress(BuildContext context) async {
  final level = context.read<AvatarProvider>().avatar?.level ?? 1;
  final skills = context.read<SkillProvider>().getProgressionStats().mastered;
  final bosses = await BossBattleScreen.beaten();
  final reef = await placeProgress('reef');
  final outback = await placeProgress('outback');
  return {
    Challenge.level: level,
    Challenge.skills: skills,
    Challenge.bosses: bosses.length,
    Challenge.crystals: wholeCrystals(await crystalShards()),
    Challenge.reef: reef.parts + (bosses.contains('reef') ? 1 : 0),
    Challenge.reefAnimals: reef.seen.length,
    Challenge.outback: outback.parts + (bosses.contains('outback') ? 1 : 0),
    Challenge.outbackAnimals: outback.seen.length,
    Challenge.trips: await tripsDone(),
    Challenge.medals: medalCount(await gameBests()),
  };
}

/// Everything there is to choose from: the animal's own colours, then the
/// catalogue.
List<ShopItem> wardrobe(Avatar avatar, ShopService shop) => [
      for (final (i, color)
          in CosmeticsLibrary.getSkinColorsForCharacter(avatar.baseCharacter)
              .indexed)
        ShopItem(
          id: 'fur_own_${i + 1}',
          name: 'Natural ${i + 1}',
          description: 'A colour from nature.',
          emoji: '🐾',
          category: ShopCategory.fur,
          color: color,
        ),
      ...shop.items,
    ];

/// Whether the hero has [item] on right now. Moves and things for the island
/// are never worn.
bool isOn(ShopItem item, Avatar avatar, ShopService shop) =>
    switch (item.category) {
      ShopCategory.outfits => avatar.outfitId == item.id,
      ShopCategory.fur => avatar.skinColor == item.color,
      ShopCategory.emotes || ShopCategory.home => false,
      ShopCategory.effects ||
      ShopCategory.backgrounds =>
        shop.equippedIn(item.category) == item.id,
      ShopCategory.looks ||
      ShopCategory.voices ||
      ShopCategory.cheers =>
        traitOf(avatar.accessoryId, item.category) == item,
      _ => avatar.accessoryId.split(',').contains(item.id),
    };

/// The face, voice or cheer among the ids in [worn], or the one a hero starts
/// with. Saves from before there was a choice have none.
ShopItem traitOf(String worn, ShopCategory kind) {
  final all = ShopDatabase.getByCategory(kind);
  final ids = worn.split(',');
  return all.firstWhere((i) => ids.contains(i.id), orElse: () => all.first);
}

/// Puts [item] on or takes it off. Clothes and fur are swapped, never removed.
Future<void> wear(ShopItem item, AvatarProvider avatars, ShopService shop,
    {required bool on}) async {
  final avatar = avatars.avatar;
  if (avatar == null) return;
  switch (item.category) {
    case ShopCategory.outfits:
      if (on) await avatars.changeOutfit(item.id);
    case ShopCategory.fur:
      if (on) await avatars.changeSkinColor(item.color!);
    case ShopCategory.emotes:
    case ShopCategory.home:
      break;
    case ShopCategory.effects:
    case ShopCategory.backgrounds:
      await shop.equip(item.category, on ? item.id : '');
    case ShopCategory.avatarAccessories:
    case ShopCategory.faces:
    case ShopCategory.neck:
    case ShopCategory.back:
    case ShopCategory.looks:
    case ShopCategory.voices:
    case ShopCategory.cheers:
      await avatars.changeAccessory(
          ShopDatabase.dress(avatar.accessoryId, item, on: on));
  }
}

/// The wardrobe as the 3D world needs it.
Map<String, Object?> wardrobeMessage(
        Avatar avatar, ShopService shop, ChallengeProgress progress,
        {required int year}) =>
    {
      'purse': shop.coins,
      'year': year,
      'kinds': [
        for (final c in ShopCategory.values)
          {'id': c.name, 'name': ShopHelper.getCategoryName(c)},
      ],
      'items': [
        for (final item in wardrobe(avatar, shop))
          {
            'id': item.id,
            'name': item.name,
            'says': item.description,
            'emoji': item.emoji,
            'kind': item.category.name,
            'price': item.starCost,
            'color': item.color,
            'model': HeroSprite.wearables[item.id],
            'mine': item.ownedWith(progress),
            'on': isOn(item, avatar, shop),
            if (item.need case (final what, final goal))
              'need': {
                'ask': what.ask(goal),
                'have': progress[what] ?? 0,
                'goal': goal,
              },
          },
      ],
    };
