import 'package:equatable/equatable.dart';
import 'package:flutter/material.dart';

/// The game's pretend money is counted in 5c coins, the smallest Australian
/// coin. Saves from when the shop took stars keep their value: one star then
/// is one 5c coin now, and prices did not change.
String money(int coins) {
  final cents = coins * 5;
  return cents < 100 && cents > 0
      ? '${cents}c'
      : '\$${cents ~/ 100}.${'${cents % 100}'.padLeft(2, '0')}';
}

/// Things a child can do to earn an item instead of buying it.
enum Challenge {
  level,
  bosses,
  crystals,
  skills,
  reef,
  reefAnimals,
  outback,
  outbackAnimals,
  snow,
  snowAnimals,
  trips,
  medals;

  String ask(int goal) => switch (this) {
        level => 'Reach level $goal',
        bosses =>
          goal == 1 ? 'Make friends with a boss' : 'Befriend $goal bosses',
        crystals => goal == 1
            ? 'Finish 3 quests on one island to fill its crystal'
            : 'Fill the crystals on $goal islands',
        skills => 'Master $goal skills',
        // Three parts, then the one who left the ink.
        reef => switch (goal) {
            1 => 'Bring colour back to one part of the reef',
            4 => 'Follow the ink trail on the reef',
            _ => 'Bring colour back to $goal parts of the reef',
          },
        reefAnimals => 'Meet $goal reef animals',
        outback => switch (goal) {
            1 => 'Bring the rain back to the red centre',
            2 => 'Light up the cave in the red centre',
            3 => 'Clean the telescopes in the red centre',
            _ => 'Follow the trail of dust in the red centre',
          },
        outbackAnimals => 'Meet $goal desert animals',
        snow => switch (goal) {
            1 => 'Dig out the burrows in the high country',
            2 => 'Light the lake in the high country',
            3 => 'Open the ski run in the high country',
            _ => 'Follow the snowballs in the high country',
          },
        snowAnimals => 'Meet $goal mountain animals',
        trips => 'Finish $goal daily trips',
        medals => 'Win $goal mini game medals',
      };
}

/// How far the child is with each [Challenge].
typedef ChallengeProgress = Map<Challenge, int>;

/// Something to wear, do or look at. It is bought, earned, or free.
class ShopItem extends Equatable {
  final String id;
  final String name;
  final String description;
  final String emoji;
  final ShopCategory category;

  /// Price in 5c coins. Zero for things that are free or earned.
  final int starCost;

  /// Earned by doing this, never sold.
  final (Challenge, int)? need;

  /// For clothes and fur, the colour it gives.
  final String? color;
  final bool isPurchased;
  final DateTime? purchasedAt;
  final String? previewImage; // Optional image path

  const ShopItem({
    required this.id,
    required this.name,
    required this.description,
    required this.emoji,
    required this.category,
    this.starCost = 0,
    this.need,
    this.color,
    this.isPurchased = false,
    this.purchasedAt,
    this.previewImage,
  });

  ShopItem copyWith({
    String? id,
    String? name,
    String? description,
    String? emoji,
    ShopCategory? category,
    int? starCost,
    bool? isPurchased,
    DateTime? purchasedAt,
    String? previewImage,
  }) {
    return ShopItem(
      id: id ?? this.id,
      name: name ?? this.name,
      description: description ?? this.description,
      emoji: emoji ?? this.emoji,
      category: category ?? this.category,
      starCost: starCost ?? this.starCost,
      need: need,
      color: color,
      isPurchased: isPurchased ?? this.isPurchased,
      purchasedAt: purchasedAt ?? this.purchasedAt,
      previewImage: previewImage ?? this.previewImage,
    );
  }

  bool ownedWith(ChallengeProgress progress) => switch (need) {
        (final what, final goal) => (progress[what] ?? 0) >= goal,
        null => isPurchased || starCost == 0,
      };

  @override
  List<Object?> get props => [
        id,
        name,
        description,
        emoji,
        category,
        starCost,
        need,
        color,
        isPurchased,
        purchasedAt,
        previewImage,
      ];
}

enum ShopCategory {
  avatarAccessories,
  faces,
  neck,
  back,
  outfits,
  fur,
  looks,
  voices,
  cheers,
  emotes,
  effects,
  backgrounds,
  home;

  /// One of each of these can be worn at once.
  bool get isWorn =>
      this == avatarAccessories ||
      this == faces ||
      this == neck ||
      this == back;

  /// Part of who the hero is. Always one of each, free for everyone.
  bool get isTrait => this == looks || this == voices || this == cheers;

  /// Swapped for another, never taken off.
  bool get stays => this == outfits || this == fur || isTrait;
}

/// Shop item database with all available items
class ShopDatabase {
  static const List<ShopItem> allItems = [
    // Avatar Accessories
    ShopItem(
      id: 'accessory_crown',
      name: 'Royal Crown',
      description: 'Look like royalty with this shiny crown!',
      emoji: '👑',
      category: ShopCategory.avatarAccessories,
      starCost: 100,
    ),
    ShopItem(
      id: 'accessory_glasses',
      name: 'Smart Glasses',
      description: 'Look smart and stylish!',
      emoji: '👓',
      category: ShopCategory.faces,
      starCost: 50,
    ),
    ShopItem(
      id: 'accessory_hat_wizard',
      name: 'Wizard Hat',
      description: 'Master of magical knowledge!',
      emoji: '🧙',
      category: ShopCategory.avatarAccessories,
      starCost: 150,
    ),
    ShopItem(
      id: 'accessory_hat_pirate',
      name: 'Pirate Hat',
      description: 'Adventure awaits on the high seas!',
      emoji: '🏴‍☠️',
      category: ShopCategory.avatarAccessories,
      starCost: 120,
    ),
    ShopItem(
      id: 'accessory_headphones',
      name: 'Cool Headphones',
      description: 'Listen to your favourite learning tunes!',
      emoji: '🎧',
      category: ShopCategory.avatarAccessories,
      starCost: 80,
    ),

    // Backgrounds
    ShopItem(
      id: 'bg_space',
      name: 'Space Sky',
      description: 'Stars all around the islands.',
      emoji: '🌌',
      category: ShopCategory.backgrounds,
      starCost: 200,
    ),
    ShopItem(
      id: 'bg_rainbow',
      name: 'Rainbow Sky',
      description: 'A giant rainbow over the sea.',
      emoji: '🌈',
      category: ShopCategory.backgrounds,
      starCost: 150,
    ),
    ShopItem(
      id: 'bg_ocean',
      name: 'Ocean Sky',
      description: 'Deep blue, fading to sea green.',
      emoji: '🌊',
      category: ShopCategory.backgrounds,
      starCost: 180,
    ),
    ShopItem(
      id: 'bg_forest',
      name: 'Forest Sky',
      description: 'Soft green light, like under the trees.',
      emoji: '🌲',
      category: ShopCategory.backgrounds,
      starCost: 160,
    ),
    ShopItem(
      id: 'bg_castle',
      name: 'Sunset Sky',
      description: 'Warm orange at the end of the day.',
      emoji: '🏰',
      category: ShopCategory.backgrounds,
      starCost: 220,
    ),

    ShopItem(
      id: 'bg_candy',
      name: 'Fairy Floss Sky',
      description: 'Pink, soft and sweet.',
      emoji: '🍬',
      category: ShopCategory.backgrounds,
      starCost: 170,
    ),
    ShopItem(
      id: 'bg_outback',
      name: 'Outback Dusk',
      description: 'Purple hills and an orange glow.',
      emoji: '🏜️',
      category: ShopCategory.backgrounds,
      starCost: 190,
    ),
    ShopItem(
      id: 'bg_cross',
      name: 'Southern Cross',
      description: 'Five stars, and two bright pointers beside them.',
      emoji: '✨',
      category: ShopCategory.backgrounds,
      need: (Challenge.skills, 6),
    ),
    // Effects
    ShopItem(
      id: 'effect_sparkles',
      name: 'Sparkle Trail',
      description: 'Leave sparkles wherever you go!',
      emoji: '✨',
      category: ShopCategory.effects,
      starCost: 100,
    ),
    ShopItem(
      id: 'effect_fireworks',
      name: 'Fireworks Trail',
      description: 'Red, gold and blue sparks behind you.',
      emoji: '🎆',
      category: ShopCategory.effects,
      starCost: 150,
    ),
    ShopItem(
      id: 'effect_rainbow',
      name: 'Rainbow Trail',
      description: 'Every colour, one after another.',
      emoji: '🌈',
      category: ShopCategory.effects,
      starCost: 130,
    ),
    ShopItem(
      id: 'effect_stars',
      name: 'Golden Trail',
      description: 'A golden streak wherever you run.',
      emoji: '⭐',
      category: ShopCategory.effects,
      starCost: 120,
    ),

    ShopItem(
      id: 'effect_bubbles',
      name: 'Bubble Trail',
      description: 'Pop, pop, pop.',
      emoji: '🫧',
      category: ShopCategory.effects,
      starCost: 110,
    ),
    ShopItem(
      id: 'effect_leaves',
      name: 'Gum Leaf Trail',
      description: 'Leaves that follow you home.',
      emoji: '🍃',
      category: ShopCategory.effects,
      starCost: 90,
    ),
    ShopItem(
      id: 'effect_wattle',
      name: 'Wattle Trail',
      description: 'Fluffy, golden and a bit sneezy.',
      emoji: '🌼',
      category: ShopCategory.effects,
      starCost: 95,
    ),
    ShopItem(
      id: 'effect_dust',
      name: 'Red Dust',
      description: 'Like a ute on a dirt road.',
      emoji: '🏜️',
      category: ShopCategory.effects,
      starCost: 85,
    ),
    ShopItem(
      id: 'effect_snow',
      name: 'Snowflake Trail',
      description: 'No two are the same.',
      emoji: '❄️',
      category: ShopCategory.effects,
      need: (Challenge.snowAnimals, 8),
    ),
    ShopItem(
      id: 'effect_ink',
      name: 'Rainbow Ink',
      description: 'A little gift from the reef.',
      emoji: '🦑',
      category: ShopCategory.effects,
      need: (Challenge.reefAnimals, 8),
    ),
    ShopItem(
      id: 'effect_petals',
      name: 'Wildflower Trail',
      description: 'Flowers wherever you walk.',
      emoji: '🌸',
      category: ShopCategory.effects,
      need: (Challenge.outbackAnimals, 8),
    ),
    // Outfits
    ShopItem(
      id: 'outfit_superhero',
      name: 'Superhero Red',
      description: 'Bold red, for bold heroes.',
      color: '#E53935',
      emoji: '🦸',
      category: ShopCategory.outfits,
      starCost: 250,
    ),
    ShopItem(
      id: 'outfit_scientist',
      name: 'Science Teal',
      description: 'For careful experiments.',
      color: '#26A69A',
      emoji: '🥼',
      category: ShopCategory.outfits,
      starCost: 200,
    ),
    ShopItem(
      id: 'outfit_astronaut',
      name: 'Space Blue',
      description: 'The colour of the sky just before the stars.',
      color: '#5C6BC0',
      emoji: '👨‍🚀',
      category: ShopCategory.outfits,
      starCost: 300,
    ),
    ShopItem(
      id: 'outfit_detective',
      name: 'Detective Brown',
      description: 'Nobody notices you. Perfect for clues.',
      color: '#6D4C41',
      emoji: '🕵️',
      category: ShopCategory.outfits,
      starCost: 220,
    ),

    // Free, or earned by playing
    ShopItem(
      id: 'acc_bow',
      name: 'Bow',
      description: 'A soft red bow.',
      emoji: '🎀',
      category: ShopCategory.avatarAccessories,
    ),
    ShopItem(
      id: 'acc_hat',
      name: 'Explorer Hat',
      description: 'Every adventure needs one.',
      emoji: '🤠',
      category: ShopCategory.avatarAccessories,
      need: (Challenge.level, 2),
    ),
    ShopItem(
      id: 'acc_star',
      name: 'Star Clip',
      description: 'Because you are one.',
      emoji: '⭐',
      category: ShopCategory.avatarAccessories,
      need: (Challenge.level, 6),
    ),
    ShopItem(
      id: 'accessory_flower_crown',
      name: 'Flower Crown',
      description: 'Picked from every island.',
      emoji: '🌸',
      category: ShopCategory.avatarAccessories,
      need: (Challenge.crystals, 1),
    ),
    ShopItem(
      id: 'accessory_grad_cap',
      name: 'Graduation Cap',
      description: 'For someone who knows a lot.',
      emoji: '🎓',
      category: ShopCategory.avatarAccessories,
      need: (Challenge.skills, 5),
    ),
    ShopItem(
      id: 'accessory_medal',
      name: 'Star Medal',
      description: 'For being brave and kind.',
      emoji: '🏅',
      category: ShopCategory.neck,
      need: (Challenge.bosses, 1),
    ),

    // Hats, glasses and neckwear
    ShopItem(
      id: 'accessory_cap',
      name: 'Star Cap',
      description: 'A purple cap with a gold star.',
      emoji: '🧢',
      category: ShopCategory.avatarAccessories,
      starCost: 75,
    ),
    ShopItem(
      id: 'accessory_beanie',
      name: 'Beanie',
      description: 'Warm ears for cold mornings.',
      emoji: '🧶',
      category: ShopCategory.avatarAccessories,
      starCost: 85,
    ),
    ShopItem(
      id: 'accessory_party_hat',
      name: 'Party Hat',
      description: 'Every day can be a party.',
      emoji: '🥳',
      category: ShopCategory.avatarAccessories,
      starCost: 55,
    ),
    ShopItem(
      id: 'accessory_sun_hat',
      name: 'Sun Hat',
      description: 'Slip, slop, slap!',
      emoji: '👒',
      category: ShopCategory.avatarAccessories,
      starCost: 95,
    ),
    ShopItem(
      id: 'accessory_helmet',
      name: 'Bike Helmet',
      description: 'Safety first, then speed.',
      emoji: '🚲',
      category: ShopCategory.avatarAccessories,
      starCost: 110,
    ),
    ShopItem(
      id: 'accessory_bush_hat',
      name: 'Bush Hat',
      description: 'Ready for the outback.',
      emoji: '🌾',
      category: ShopCategory.avatarAccessories,
      starCost: 130,
    ),
    ShopItem(
      id: 'accessory_chef_hat',
      name: 'Chef Hat',
      description: 'What is cooking today?',
      emoji: '🧑‍🍳',
      category: ShopCategory.avatarAccessories,
      starCost: 145,
    ),
    ShopItem(
      id: 'accessory_sunnies',
      name: 'Sunnies',
      description: 'Too cool for the shade.',
      emoji: '😎',
      category: ShopCategory.faces,
      starCost: 65,
    ),
    ShopItem(
      id: 'accessory_star_glasses',
      name: 'Star Glasses',
      description: 'See everything as a star.',
      emoji: '🤩',
      category: ShopCategory.faces,
      starCost: 115,
    ),
    ShopItem(
      id: 'accessory_scarf',
      name: 'Scarf',
      description: 'Red, woolly and warm.',
      emoji: '🧣',
      category: ShopCategory.neck,
      starCost: 70,
    ),
    ShopItem(
      id: 'accessory_bow_tie',
      name: 'Bow Tie',
      description: 'Very smart indeed.',
      emoji: '👔',
      category: ShopCategory.neck,
      starCost: 45,
    ),

    ShopItem(
      id: 'accessory_unicorn',
      name: 'Unicorn Horn',
      description: 'A little bit magic.',
      emoji: '🦄',
      category: ShopCategory.avatarAccessories,
      starCost: 160,
    ),
    ShopItem(
      id: 'accessory_frog_hat',
      name: 'Frog Hat',
      description: 'Ribbit! It is watching you too.',
      emoji: '🐸',
      category: ShopCategory.avatarAccessories,
      starCost: 125,
    ),
    ShopItem(
      id: 'accessory_propeller',
      name: 'Propeller Cap',
      description: 'Four colours and one good spin.',
      emoji: '🚁',
      category: ShopCategory.avatarAccessories,
      starCost: 105,
    ),
    ShopItem(
      id: 'accessory_snorkel',
      name: 'Snorkel',
      description: 'Ready for the reef.',
      emoji: '🤿',
      category: ShopCategory.faces,
      starCost: 90,
    ),
    ShopItem(
      id: 'accessory_wattle',
      name: 'Wattle Garland',
      description: 'Golden wattle, our national flower.',
      emoji: '🌼',
      category: ShopCategory.neck,
      need: (Challenge.skills, 3),
    ),
    ShopItem(
      id: 'back_backpack',
      name: 'Backpack',
      description: 'With a mat for camping out.',
      emoji: '🎒',
      category: ShopCategory.back,
      starCost: 140,
    ),
    ShopItem(
      id: 'back_wings',
      name: 'Butterfly Wings',
      description: 'Blue, pink and very pretty.',
      emoji: '🦋',
      category: ShopCategory.back,
      starCost: 240,
    ),
    ShopItem(
      id: 'back_cape',
      name: 'Hero Cape',
      description: 'For everyone who helps a friend.',
      emoji: '🦸',
      category: ShopCategory.back,
      need: (Challenge.bosses, 2),
    ),
    ShopItem(
      id: 'back_jetpack',
      name: 'Jetpack',
      description: 'Three, two, one, lift off!',
      emoji: '🚀',
      category: ShopCategory.back,
      need: (Challenge.level, 12),
    ),
    // Beach, backyard and bush
    ShopItem(
      id: 'accessory_cork_hat',
      name: 'Cork Hat',
      description: 'The corks swing and shoo the flies.',
      emoji: '🪰',
      category: ShopCategory.avatarAccessories,
      starCost: 135,
    ),
    ShopItem(
      id: 'accessory_surf_cap',
      name: 'Surf Rescue Cap',
      description: 'Red and yellow. Always swim between the flags.',
      emoji: '🏖️',
      category: ShopCategory.avatarAccessories,
      starCost: 90,
    ),
    ShopItem(
      id: 'accessory_cricket_hat',
      name: 'Cricket Hat',
      description: 'For long, sunny days in the field.',
      emoji: '🏏',
      category: ShopCategory.avatarAccessories,
      starCost: 100,
    ),
    ShopItem(
      id: 'accessory_galah',
      name: 'Galah',
      description: 'It likes the view from up there.',
      emoji: '🦜',
      category: ShopCategory.avatarAccessories,
      need: (Challenge.crystals, 4),
    ),
    ShopItem(
      id: 'accessory_headlamp',
      name: 'Head Torch',
      description: 'For caves, and for reading in bed.',
      emoji: '🔦',
      category: ShopCategory.avatarAccessories,
      need: (Challenge.trips, 6),
    ),
    ShopItem(
      id: 'accessory_bilby',
      name: 'Bilby Ears',
      description: 'You can hear a grub under the sand.',
      emoji: '🐰',
      category: ShopCategory.avatarAccessories,
      starCost: 125,
    ),
    ShopItem(
      id: 'accessory_dusty',
      name: 'Little Whirlwind',
      description: 'A tiny dust storm that likes to dance.',
      emoji: '🌪️',
      category: ShopCategory.avatarAccessories,
      need: (Challenge.outback, 4),
    ),
    ShopItem(
      id: 'accessory_earmuffs',
      name: 'Fluffy Earmuffs',
      description: 'Warm ears, happy bears.',
      emoji: '🎧',
      category: ShopCategory.avatarAccessories,
      starCost: 110,
    ),
    ShopItem(
      id: 'back_skis',
      name: 'Skis',
      description: 'Point them downhill and hold on.',
      emoji: '🎿',
      category: ShopCategory.avatarAccessories,
      starCost: 160,
    ),
    ShopItem(
      id: 'accessory_drift',
      name: 'Little Snowdrift',
      description: 'It promises not to melt.',
      emoji: '⛄',
      category: ShopCategory.avatarAccessories,
      need: (Challenge.snow, 4),
    ),
    ShopItem(
      id: 'accessory_cuttlefish',
      name: 'Smudge Hat',
      description: 'A shy friend for the top of your head.',
      emoji: '🦑',
      category: ShopCategory.avatarAccessories,
      need: (Challenge.reef, 4),
    ),
    ShopItem(
      id: 'accessory_zinc',
      name: 'Bright Zinc',
      description: 'Slop on some colour before you go out.',
      emoji: '🧴',
      category: ShopCategory.faces,
      starCost: 40,
    ),
    ShopItem(
      id: 'accessory_towel',
      name: 'Beach Towel',
      description: 'Still a bit sandy.',
      emoji: '🏖️',
      category: ShopCategory.neck,
      starCost: 60,
    ),
    ShopItem(
      id: 'back_surfboard',
      name: 'Surfboard',
      description: 'Surf is up!',
      emoji: '🏄',
      category: ShopCategory.back,
      starCost: 200,
    ),
    ShopItem(
      id: 'back_swag',
      name: 'Swag',
      description: 'Roll it out and sleep under the stars.',
      emoji: '🏕️',
      category: ShopCategory.back,
      need: (Challenge.trips, 12),
    ),
    ShopItem(
      id: 'back_shell',
      name: 'Turtle Shell',
      description: 'Slow and steady.',
      emoji: '🐢',
      category: ShopCategory.back,
      starCost: 210,
    ),
    ShopItem(
      id: 'back_cricket_bat',
      name: 'Cricket Bat',
      description: 'Backyard rules: over the fence is out.',
      emoji: '🏏',
      category: ShopCategory.back,
      starCost: 120,
    ),
    ShopItem(
      id: 'back_joey',
      name: 'Koala Joey',
      description: 'A young koala, holding on tight.',
      emoji: '🐨',
      category: ShopCategory.back,
      need: (Challenge.skills, 10),
    ),
    // Clothes colours
    ShopItem(
      id: 'outfit_adventure',
      name: 'Adventure Pink',
      description: 'Where every hero starts.',
      emoji: '🎒',
      category: ShopCategory.outfits,
      color: '#FF6B9D',
    ),
    ShopItem(
      id: 'outfit_sky_scout',
      name: 'Sky Scout',
      description: 'Bright blue and breezy.',
      emoji: '🩵',
      category: ShopCategory.outfits,
      color: '#2979FF',
    ),
    ShopItem(
      id: 'outfit_garden_hero',
      name: 'Garden Hero',
      description: 'Fresh leafy green.',
      emoji: '🌱',
      category: ShopCategory.outfits,
      color: '#00A86B',
    ),
    ShopItem(
      id: 'outfit_lemon',
      name: 'Lemon',
      description: 'As sunny as summer.',
      emoji: '🍋',
      category: ShopCategory.outfits,
      starCost: 35,
      color: '#F9C80E',
    ),
    ShopItem(
      id: 'outfit_coral',
      name: 'Coral',
      description: 'The colour of a warm reef.',
      emoji: '🪸',
      category: ShopCategory.outfits,
      starCost: 45,
      color: '#FF7F6B',
    ),
    ShopItem(
      id: 'outfit_lavender',
      name: 'Lavender',
      description: 'Soft purple, like the fields.',
      emoji: '🪻',
      category: ShopCategory.outfits,
      starCost: 45,
      color: '#B39DDB',
    ),
    ShopItem(
      id: 'outfit_berry',
      name: 'Berry',
      description: 'Deep pink and a bit cheeky.',
      emoji: '🫐',
      category: ShopCategory.outfits,
      starCost: 60,
      color: '#AD1457',
    ),
    ShopItem(
      id: 'outfit_midnight',
      name: 'Midnight',
      description: 'Almost black, with a hint of blue.',
      emoji: '🌙',
      category: ShopCategory.outfits,
      starCost: 80,
      color: '#1F2A5A',
    ),
    ShopItem(
      id: 'outfit_forest',
      name: 'Forest',
      description: 'Green as the tallest gum.',
      emoji: '🌳',
      category: ShopCategory.outfits,
      need: (Challenge.level, 3),
      color: '#2D5016',
    ),
    ShopItem(
      id: 'outfit_ocean',
      name: 'Ocean',
      description: 'Cool and calm.',
      emoji: '🐬',
      category: ShopCategory.outfits,
      need: (Challenge.level, 5),
      color: '#4ECDC4',
    ),
    ShopItem(
      id: 'outfit_sunset',
      name: 'Sunset',
      description: 'Warm orange, end of day.',
      emoji: '🌇',
      category: ShopCategory.outfits,
      need: (Challenge.level, 7),
      color: '#FFA500',
    ),
    ShopItem(
      id: 'outfit_royal',
      name: 'Royal',
      description: 'Purple fit for a palace.',
      emoji: '🏰',
      category: ShopCategory.outfits,
      need: (Challenge.level, 10),
      color: '#9B59B6',
    ),

    ShopItem(
      id: 'outfit_eucalypt',
      name: 'Eucalypt',
      description: 'Soft grey-green, like gum leaves.',
      emoji: '🌿',
      category: ShopCategory.outfits,
      starCost: 50,
      color: '#6F9A7E',
    ),
    ShopItem(
      id: 'outfit_red_earth',
      name: 'Red Earth',
      description: 'The colour of the outback.',
      emoji: '🏜️',
      category: ShopCategory.outfits,
      starCost: 65,
      color: '#B5502B',
    ),
    ShopItem(
      id: 'outfit_jacaranda',
      name: 'Jacaranda',
      description: 'Purple streets in November.',
      emoji: '🪻',
      category: ShopCategory.outfits,
      starCost: 65,
      color: '#7F6BD0',
    ),
    // Fur, scales and feathers
    ShopItem(
      id: 'fur_mint',
      name: 'Mint',
      description: 'Cool and fresh.',
      emoji: '🌿',
      category: ShopCategory.fur,
      starCost: 60,
      color: '#8EDBB9',
    ),
    ShopItem(
      id: 'fur_rose',
      name: 'Rose',
      description: 'Pink from nose to tail.',
      emoji: '🌷',
      category: ShopCategory.fur,
      starCost: 60,
      color: '#F48FB1',
    ),
    ShopItem(
      id: 'fur_sky',
      name: 'Sky',
      description: 'A piece of a clear day.',
      emoji: '☁️',
      category: ShopCategory.fur,
      starCost: 60,
      color: '#81C4F5',
    ),
    ShopItem(
      id: 'fur_lilac',
      name: 'Lilac',
      description: 'A gentle purple.',
      emoji: '💜',
      category: ShopCategory.fur,
      starCost: 75,
      color: '#B79CED',
    ),
    ShopItem(
      id: 'fur_midnight',
      name: 'Midnight',
      description: 'Hard to spot after dark.',
      emoji: '🌌',
      category: ShopCategory.fur,
      starCost: 90,
      color: '#3B4A7A',
    ),
    ShopItem(
      id: 'fur_gold',
      name: 'Gold',
      description: 'Shines like treasure.',
      emoji: '🏆',
      category: ShopCategory.fur,
      need: (Challenge.crystals, 3),
      color: '#F2B632',
    ),

    // Who the hero is. The first of each kind is what a hero starts with. The
    // word after the underscore is what tool/world3d knows it by.
    ShopItem(
      id: 'look_happy',
      name: 'Happy',
      description: 'A friendly smile.',
      emoji: '🙂',
      category: ShopCategory.looks,
    ),
    ShopItem(
      id: 'look_grin',
      name: 'Big grin',
      description: 'All smiles, all day.',
      emoji: '😁',
      category: ShopCategory.looks,
    ),
    ShopItem(
      id: 'look_brave',
      name: 'Brave',
      description: 'Ready for anything.',
      emoji: '💪',
      category: ShopCategory.looks,
    ),
    ShopItem(
      id: 'look_cheeky',
      name: 'Cheeky',
      description: 'Up to something fun.',
      emoji: '😜',
      category: ShopCategory.looks,
    ),
    ShopItem(
      id: 'look_sleepy',
      name: 'Sleepy',
      description: 'Calm and cosy.',
      emoji: '😴',
      category: ShopCategory.looks,
    ),
    ShopItem(
      id: 'look_freckles',
      name: 'Freckles',
      description: 'Three on each cheek.',
      emoji: '🌻',
      category: ShopCategory.looks,
    ),
    ShopItem(
      id: 'look_lashes',
      name: 'Long lashes',
      description: 'Flutter, flutter.',
      emoji: '🦋',
      category: ShopCategory.looks,
    ),
    ShopItem(
      id: 'voice_own',
      name: 'Natural',
      description: 'The voice this animal was born with.',
      emoji: '🗣️',
      category: ShopCategory.voices,
    ),
    ShopItem(
      id: 'voice_deep',
      name: 'Deep',
      description: 'Low and rumbly.',
      emoji: '🐻',
      category: ShopCategory.voices,
    ),
    ShopItem(
      id: 'voice_squeaky',
      name: 'Squeaky',
      description: 'High and quick.',
      emoji: '🐭',
      category: ShopCategory.voices,
    ),
    ShopItem(
      id: 'voice_robot',
      name: 'Robot',
      description: 'Beep. Boop. Hello.',
      emoji: '🤖',
      category: ShopCategory.voices,
    ),
    ShopItem(
      id: 'joy_hooray',
      name: 'Hooray',
      description: 'Both arms up high.',
      emoji: '🙌',
      category: ShopCategory.cheers,
    ),
    ShopItem(
      id: 'joy_pump',
      name: 'Fist pump',
      description: 'Yes! Got it!',
      emoji: '✊',
      category: ShopCategory.cheers,
    ),
    ShopItem(
      id: 'joy_hops',
      name: 'Bunny hops',
      description: 'Boing, boing, boing.',
      emoji: '🐰',
      category: ShopCategory.cheers,
    ),
    ShopItem(
      id: 'joy_wiggle',
      name: 'Wiggle',
      description: 'A silly victory dance.',
      emoji: '🪩',
      category: ShopCategory.cheers,
    ),

    // Moves
    ShopItem(
      id: 'emote_wave',
      name: 'Wave',
      description: 'Say hello.',
      emoji: '👋',
      category: ShopCategory.emotes,
    ),
    ShopItem(
      id: 'emote_cheer',
      name: 'Cheer',
      description: 'Hooray!',
      emoji: '🙌',
      category: ShopCategory.emotes,
    ),
    ShopItem(
      id: 'emote_bow',
      name: 'Take a Bow',
      description: 'Thank you, thank you.',
      emoji: '🙇',
      category: ShopCategory.emotes,
      starCost: 40,
    ),
    ShopItem(
      id: 'emote_spin',
      name: 'Spin',
      description: 'Round and round.',
      emoji: '🌀',
      category: ShopCategory.emotes,
      starCost: 50,
    ),
    ShopItem(
      id: 'emote_nap',
      name: 'Nap',
      description: 'A little rest.',
      emoji: '😴',
      category: ShopCategory.emotes,
      starCost: 55,
    ),
    ShopItem(
      id: 'emote_star_jump',
      name: 'Star Jump',
      description: 'Arms out, legs out!',
      emoji: '🤸',
      category: ShopCategory.emotes,
      starCost: 65,
    ),
    ShopItem(
      id: 'emote_dance',
      name: 'Dance',
      description: 'Side to side with style.',
      emoji: '🕺',
      category: ShopCategory.emotes,
      starCost: 100,
    ),
    ShopItem(
      id: 'emote_robot',
      name: 'Robot',
      description: 'Beep. Boop.',
      emoji: '🤖',
      category: ShopCategory.emotes,
      need: (Challenge.bosses, 3),
    ),
    ShopItem(
      id: 'emote_flip',
      name: 'Flip',
      description: 'Up and all the way over.',
      emoji: '🎪',
      category: ShopCategory.emotes,
      need: (Challenge.level, 8),
    ),

    ShopItem(
      id: 'emote_guitar',
      name: 'Air Guitar',
      description: 'The best band has just one member.',
      emoji: '🎸',
      category: ShopCategory.emotes,
      starCost: 75,
    ),
    ShopItem(
      id: 'emote_swim',
      name: 'Swim',
      description: 'Freestyle, all the way.',
      emoji: '🏊',
      category: ShopCategory.emotes,
      starCost: 85,
    ),
    ShopItem(
      id: 'emote_roo',
      name: 'Roo Boxing',
      description: 'Left, right, boing!',
      emoji: '🦘',
      category: ShopCategory.emotes,
      need: (Challenge.crystals, 2),
    ),
    ShopItem(
      id: 'emote_surf',
      name: 'Surf',
      description: 'Knees bent, arms out.',
      emoji: '🏄',
      category: ShopCategory.emotes,
      starCost: 80,
    ),
    ShopItem(
      id: 'emote_bowl',
      name: 'Bowl',
      description: 'Run up, arm over. Howzat!',
      emoji: '🏏',
      category: ShopCategory.emotes,
      starCost: 70,
    ),
    ShopItem(
      id: 'emote_swoop',
      name: 'Magpie Swoop',
      description: 'It is spring. Cover your head!',
      emoji: '🐦',
      category: ShopCategory.emotes,
      starCost: 45,
    ),
    // Things for the child's own island
    ShopItem(
      id: 'home_bench',
      name: 'Garden Bench',
      description: 'Sit down and look at your island.',
      emoji: '🪑',
      category: ShopCategory.home,
    ),
    ShopItem(
      id: 'home_stones',
      name: 'Stepping Stones',
      description: 'A path you can walk on.',
      emoji: '🪨',
      category: ShopCategory.home,
      starCost: 30,
    ),
    ShopItem(
      id: 'home_flowers',
      name: 'Flower Bed',
      description: 'Five bright flowers in a round bed.',
      emoji: '🌼',
      category: ShopCategory.home,
      starCost: 35,
    ),
    ShopItem(
      id: 'home_lantern',
      name: 'Lantern',
      description: 'A warm light for the path.',
      emoji: '🏮',
      category: ShopCategory.home,
      starCost: 40,
    ),
    ShopItem(
      id: 'home_veg',
      name: 'Vegie Patch',
      description: 'Carrots and cabbages in rows.',
      emoji: '🥕',
      category: ShopCategory.home,
      starCost: 55,
    ),
    ShopItem(
      id: 'home_brush',
      name: 'Bottlebrush',
      description: 'A native bush with red, brushy flowers.',
      emoji: '🌺',
      category: ShopCategory.home,
      starCost: 60,
    ),
    ShopItem(
      id: 'home_gum',
      name: 'Gum Tree',
      description: 'A tall tree with pale bark.',
      emoji: '🌳',
      category: ShopCategory.home,
      starCost: 70,
    ),
    ShopItem(
      id: 'home_table',
      name: 'Picnic Table',
      description: 'Set for a snack with a friend.',
      emoji: '🧺',
      category: ShopCategory.home,
      starCost: 90,
    ),
    ShopItem(
      id: 'home_arch',
      name: 'Rose Arch',
      description: 'Roses that climb over an arch.',
      emoji: '🌹',
      category: ShopCategory.home,
      starCost: 110,
    ),
    ShopItem(
      id: 'home_tent',
      name: 'Camping Tent',
      description: 'For a night under the stars.',
      emoji: '⛺',
      category: ShopCategory.home,
      starCost: 140,
    ),
    ShopItem(
      id: 'home_pond',
      name: 'Duck Pond',
      description: 'One duck lives here already.',
      emoji: '🦆',
      category: ShopCategory.home,
      starCost: 160,
    ),
    ShopItem(
      id: 'home_swing',
      name: 'Swing',
      description: 'High as you like.',
      emoji: '🎠',
      category: ShopCategory.home,
      starCost: 180,
    ),
    ShopItem(
      id: 'home_slide',
      name: 'Slide',
      description: 'Up the ladder and down you go.',
      emoji: '🛝',
      category: ShopCategory.home,
      starCost: 210,
    ),
    ShopItem(
      id: 'home_books',
      name: 'Giant Books',
      description: 'A stack for someone who has mastered so much.',
      emoji: '📚',
      category: ShopCategory.home,
      need: (Challenge.skills, 8),
    ),
    ShopItem(
      id: 'home_cup',
      name: 'Golden Cup',
      description: 'For making friends with bosses.',
      emoji: '🏆',
      category: ShopCategory.home,
      need: (Challenge.bosses, 2),
    ),
    ShopItem(
      id: 'home_statue',
      name: 'Hero Statue',
      description: 'You, in gold, holding a star.',
      emoji: '🗿',
      category: ShopCategory.home,
      need: (Challenge.bosses, 5),
    ),
    ShopItem(
      id: 'home_crystal',
      name: 'Crystal Trophy',
      description: 'Three crystals that never fade.',
      emoji: '💎',
      category: ShopCategory.home,
      need: (Challenge.crystals, 2),
    ),
    ShopItem(
      id: 'home_star',
      name: 'Star Trophy',
      description: 'A star for a real adventurer.',
      emoji: '🌟',
      category: ShopCategory.home,
      need: (Challenge.level, 9),
    ),
    ShopItem(
      id: 'home_letterbox',
      name: 'Letterbox',
      description: 'A magpie keeps watch on top.',
      emoji: '📬',
      category: ShopCategory.home,
      starCost: 45,
    ),
    ShopItem(
      id: 'home_cricket',
      name: 'Backyard Cricket',
      description: 'A wheelie bin makes a good wicket.',
      emoji: '🏏',
      category: ShopCategory.home,
      starCost: 65,
    ),
    ShopItem(
      id: 'home_grass_tree',
      name: 'Grass Tree',
      description: 'It grows very slowly and lives for hundreds of years.',
      emoji: '🌾',
      category: ShopCategory.home,
      starCost: 75,
    ),
    ShopItem(
      id: 'home_line',
      name: 'Spinning Clothes Line',
      description: 'Do not swing on it!',
      emoji: '👕',
      category: ShopCategory.home,
      starCost: 85,
    ),
    ShopItem(
      id: 'home_termites',
      name: 'Termite Mound',
      description: 'Tiny builders made this. Some are taller than a car.',
      emoji: '🐜',
      category: ShopCategory.home,
      starCost: 80,
    ),
    ShopItem(
      id: 'home_bbq',
      name: 'Barbecue',
      description: 'Sausages are nearly ready.',
      emoji: '🌭',
      category: ShopCategory.home,
      starCost: 105,
    ),
    ShopItem(
      id: 'home_tank',
      name: 'Water Tank',
      description: 'Saves the rain for a dry day.',
      emoji: '💧',
      category: ShopCategory.home,
      starCost: 100,
    ),
    ShopItem(
      id: 'home_dunny',
      name: 'Outback Dunny',
      description: 'Check for frogs first.',
      emoji: '🚽',
      category: ShopCategory.home,
      starCost: 130,
    ),
    ShopItem(
      id: 'home_mill',
      name: 'Wind Pump',
      description: 'Lifts water from deep under the ground.',
      emoji: '🌬️',
      category: ShopCategory.home,
      starCost: 150,
    ),
    ShopItem(
      id: 'home_beach_box',
      name: 'Beach Box',
      description: 'Bright stripes, right by the sand.',
      emoji: '🏖️',
      category: ShopCategory.home,
      starCost: 170,
    ),
    ShopItem(
      id: 'home_mango',
      name: 'Giant Mango',
      description: 'Every good road trip stops at a big thing.',
      emoji: '🥭',
      category: ShopCategory.home,
      starCost: 190,
    ),
    ShopItem(
      id: 'home_ute',
      name: 'Ute',
      description: 'Room in the back for everything.',
      emoji: '🛻',
      category: ShopCategory.home,
      starCost: 260,
    ),
    // From mini game medals, and more for the shop
    ShopItem(
      id: 'accessory_space_helmet',
      name: 'Space Helmet',
      description: 'Three, two, one, lift off!',
      emoji: '👩‍🚀',
      category: ShopCategory.avatarAccessories,
      need: (Challenge.medals, 4),
    ),
    ShopItem(
      id: 'accessory_laurel',
      name: 'Golden Laurel',
      description: 'Leaves of gold for a true champion.',
      emoji: '🏅',
      category: ShopCategory.avatarAccessories,
      need: (Challenge.medals, 16),
    ),
    ShopItem(
      id: 'back_guitar',
      name: 'Guitar',
      description: 'Goes well with a bit of air guitar.',
      emoji: '🎸',
      category: ShopCategory.back,
      need: (Challenge.medals, 8),
    ),
    ShopItem(
      id: 'accessory_pavlova',
      name: 'Pavlova Hat',
      description: 'Meringue, cream and fruit. No nibbling.',
      emoji: '🍰',
      category: ShopCategory.avatarAccessories,
      starCost: 150,
    ),
    ShopItem(
      id: 'accessory_shark',
      name: 'Shark Hat',
      description: 'It only wants a cuddle.',
      emoji: '🦈',
      category: ShopCategory.avatarAccessories,
      starCost: 170,
    ),
    ShopItem(
      id: 'accessory_bee',
      name: 'Bee Feelers',
      description: 'Bzzz. Which way to the flowers?',
      emoji: '🐝',
      category: ShopCategory.avatarAccessories,
      starCost: 70,
    ),
    ShopItem(
      id: 'accessory_heart_glasses',
      name: 'Heart Glasses',
      description: 'See the good in everything.',
      emoji: '😍',
      category: ShopCategory.faces,
      starCost: 80,
    ),
    ShopItem(
      id: 'accessory_goggles',
      name: 'Swimming Goggles',
      description: 'Ready for laps.',
      emoji: '🥽',
      category: ShopCategory.faces,
      starCost: 60,
    ),
    ShopItem(
      id: 'emote_cartwheel',
      name: 'Cartwheel',
      description: 'Mind the flowers!',
      emoji: '🤸',
      category: ShopCategory.emotes,
      starCost: 110,
    ),
    ShopItem(
      id: 'emote_juggle',
      name: 'Juggle',
      description: 'Look, no hands. Well, two.',
      emoji: '🤹',
      category: ShopCategory.emotes,
      starCost: 90,
    ),
    ShopItem(
      id: 'emote_champion',
      name: 'Champion',
      description: 'For when you win gold.',
      emoji: '🏆',
      category: ShopCategory.emotes,
      need: (Challenge.medals, 12),
    ),
    ShopItem(
      id: 'home_trampoline',
      name: 'Trampoline',
      description: 'Boing! Take turns.',
      emoji: '🤾',
      category: ShopCategory.home,
      starCost: 220,
    ),
    ShopItem(
      id: 'home_pool',
      name: 'Paddling Pool',
      description: 'Fill it, then make a splash.',
      emoji: '🏊',
      category: ShopCategory.home,
      starCost: 160,
    ),
    ShopItem(
      id: 'home_marimba',
      name: 'Garden Marimba',
      description: 'Play a tune on the wooden bars.',
      emoji: '🎶',
      category: ShopCategory.home,
      starCost: 190,
    ),
    ShopItem(
      id: 'home_podium',
      name: 'Winners Podium',
      description: 'Room for you and two friends.',
      emoji: '🥇',
      category: ShopCategory.home,
      need: (Challenge.medals, 20),
    ),
    // From daily trips
    ShopItem(
      id: 'home_globe',
      name: 'Big Globe',
      description: 'Give it a spin and pick a place.',
      emoji: '🌏',
      category: ShopCategory.home,
      need: (Challenge.trips, 3),
    ),
    ShopItem(
      id: 'home_telescope',
      name: 'Telescope',
      description: 'Look for the Southern Cross.',
      emoji: '🔭',
      category: ShopCategory.home,
      need: (Challenge.trips, 9),
    ),
    ShopItem(
      id: 'home_balloon',
      name: 'Hot Air Balloon',
      description: 'Tied down, for now.',
      emoji: '🎈',
      category: ShopCategory.home,
      need: (Challenge.trips, 15),
    ),
    ShopItem(
      id: 'home_dinosaur',
      name: 'Dinosaur Bones',
      description: 'The best find of all.',
      emoji: '🦕',
      category: ShopCategory.home,
      need: (Challenge.trips, 18),
    ),
    // From the reef
    ShopItem(
      id: 'home_clam',
      name: 'Pearl Clam',
      description: 'It opened for you.',
      emoji: '🦪',
      category: ShopCategory.home,
      need: (Challenge.reef, 1),
    ),
    ShopItem(
      id: 'home_coral',
      name: 'Coral Garden',
      description: 'Every colour you brought back.',
      emoji: '🪸',
      category: ShopCategory.home,
      need: (Challenge.reef, 2),
    ),
    ShopItem(
      id: 'home_anchor',
      name: 'Old Anchor',
      description: 'From the wreck at the bottom.',
      emoji: '⚓',
      category: ShopCategory.home,
      need: (Challenge.reef, 3),
    ),
    // From the red centre
    ShopItem(
      id: 'home_wildflowers',
      name: 'Wildflower Patch',
      description: 'They waited in the sand for the rain.',
      emoji: '🌼',
      category: ShopCategory.home,
      need: (Challenge.outback, 1),
    ),
    ShopItem(
      id: 'home_cave_crystals',
      name: 'Cave Crystals',
      description: 'They shine because you cleaned them.',
      emoji: '💎',
      category: ShopCategory.home,
      need: (Challenge.outback, 2),
    ),
    ShopItem(
      id: 'home_star_dome',
      name: 'Star Dome',
      description: 'The Southern Cross lives inside.',
      emoji: '🌌',
      category: ShopCategory.home,
      need: (Challenge.outback, 3),
    ),
    // From the high country
    ShopItem(
      id: 'home_snow_gum',
      name: 'Snow Gum',
      description: 'It bends, so it never breaks.',
      emoji: '🌳',
      category: ShopCategory.home,
      need: (Challenge.snow, 1),
    ),
    ShopItem(
      id: 'home_ice_lanterns',
      name: 'Ice Lanterns',
      description: 'Warm light, cold lantern.',
      emoji: '🏮',
      category: ShopCategory.home,
      need: (Challenge.snow, 2),
    ),
    ShopItem(
      id: 'home_snow_wombat',
      name: 'Snow Wombat',
      description: 'Somebody rolled two snowballs and got carried away.',
      emoji: '☃️',
      category: ShopCategory.home,
      need: (Challenge.snow, 3),
    ),
    ShopItem(
      id: 'home_fish_tank',
      name: 'Fish Tank',
      description: 'A little bit of the reef at home.',
      emoji: '🐠',
      category: ShopCategory.home,
      starCost: 230,
    ),
  ];

  /// Get items by category
  static List<ShopItem> getByCategory(ShopCategory category) {
    return allItems.where((item) => item.category == category).toList();
  }

  static ShopItem? find(String id) =>
      allItems.where((item) => item.id == id).firstOrNull;

  /// Items earned by going from [before] to [after] in one challenge.
  static List<ShopItem> earned(Challenge what, int before, int after) => [
        for (final item in allItems)
          if (item.need case (final c, final goal)
              when c == what && goal > before && goal <= after)
            item,
      ];

  /// The next thing a new level will bring, if any.
  static ShopItem? nextAfterLevel(int level) =>
      (earned(Challenge.level, level, 999)
            ..sort((a, b) => a.need!.$2.compareTo(b.need!.$2)))
          .firstOrNull;

  /// [worn] is what the hero has on, as ids with commas between. Puts [item]
  /// on in place of anything in the same spot, or takes it off.
  static String dress(String worn, ShopItem item, {required bool on}) => [
        for (final id in worn.split(','))
          if (find(id) case final other? when other.category != item.category)
            id,
        if (on) item.id,
      ].join(',');

  /// Get purchased items
  static List<ShopItem> getPurchased(List<ShopItem> items) {
    return items.where((item) => item.isPurchased).toList();
  }

  /// Get available (not purchased) items
  static List<ShopItem> getAvailable(List<ShopItem> items) {
    return items.where((item) => !item.isPurchased).toList();
  }
}

/// Helper functions for shop UI
class ShopHelper {
  static String getCategoryName(ShopCategory category) => switch (category) {
        ShopCategory.avatarAccessories => 'Hats',
        ShopCategory.faces => 'Glasses',
        ShopCategory.neck => 'Neck',
        ShopCategory.back => 'Back',
        ShopCategory.outfits => 'Clothes',
        ShopCategory.fur => 'Fur',
        ShopCategory.looks => 'Face',
        ShopCategory.voices => 'Voice',
        ShopCategory.cheers => 'Cheer',
        ShopCategory.emotes => 'Moves',
        ShopCategory.effects => 'Trails',
        ShopCategory.backgrounds => 'Skies',
        ShopCategory.home => 'My island',
      };

  static IconData getCategoryIcon(ShopCategory category) => switch (category) {
        ShopCategory.avatarAccessories => Icons.face,
        ShopCategory.faces => Icons.visibility,
        ShopCategory.neck => Icons.military_tech,
        ShopCategory.back => Icons.backpack,
        ShopCategory.outfits => Icons.checkroom,
        ShopCategory.fur => Icons.palette,
        ShopCategory.looks => Icons.mood,
        ShopCategory.voices => Icons.record_voice_over,
        ShopCategory.cheers => Icons.celebration,
        ShopCategory.emotes => Icons.directions_run,
        ShopCategory.effects => Icons.auto_awesome,
        ShopCategory.backgrounds => Icons.wallpaper,
        ShopCategory.home => Icons.cottage,
      };

  static Color getCategoryColor(ShopCategory category) => switch (category) {
        ShopCategory.outfits || ShopCategory.fur => Colors.green,
        ShopCategory.emotes || ShopCategory.effects => Colors.amber,
        ShopCategory.backgrounds => Colors.blue,
        _ => Colors.purple,
      };
}
