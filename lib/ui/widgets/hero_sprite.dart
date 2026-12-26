import 'package:brightbound_adventures/core/models/index.dart';
import 'package:flutter/material.dart';

/// Columns of a hero sheet rendered by `tool/blender/heroes.py`.
enum HeroPose { idle, blink, walk1, walk2, cheer }

/// One companion drawn from its Blender sheet.
///
/// Sheets hold five poses across and three layers down: the full render,
/// then fur and clothes as white clay, which are multiplied by the player's
/// chosen colours. Wearables use the same rig, so one sheet fits every head.
class HeroSprite extends StatelessWidget {
  const HeroSprite({
    super.key,
    required this.character,
    required this.size,
    this.pose = HeroPose.idle,
    this.furColor,
    this.outfitColor,
    this.accessoryId = '',
  });

  final String character;
  final double size;
  final HeroPose pose;

  /// Null keeps the animal's natural colour.
  final Color? furColor;
  final Color? outfitColor;

  /// Shop ids with commas between, or '' for nothing.
  final String accessoryId;

  static String assetFor(String character) {
    final id = character.toLowerCase();
    return 'assets/images/heroes/'
        '${CompanionCatalog.ids.contains(id) ? id : 'bear'}.webp';
  }

  /// Level rewards and shop items name the same wearable differently.
  static const wearables = {
    'acc_bow': 'bow',
    'acc_hat': 'explorer_hat',
    'acc_glasses': 'glasses',
    'acc_crown': 'crown',
    'acc_star': 'star',
    'accessory_crown': 'crown',
    'accessory_glasses': 'glasses',
    'accessory_hat_wizard': 'wizard_hat',
    'accessory_hat_pirate': 'pirate_hat',
    'accessory_headphones': 'headphones',
    'accessory_cap': 'cap',
    'accessory_beanie': 'beanie',
    'accessory_bush_hat': 'bush_hat',
    'accessory_sun_hat': 'sun_hat',
    'accessory_chef_hat': 'chef_hat',
    'accessory_party_hat': 'party_hat',
    'accessory_flower_crown': 'flower_crown',
    'accessory_helmet': 'helmet',
    'accessory_grad_cap': 'grad_cap',
    'accessory_sunnies': 'sunnies',
    'accessory_star_glasses': 'star_glasses',
    'accessory_scarf': 'scarf',
    'accessory_bow_tie': 'bow_tie',
    'accessory_medal': 'medal',
    'accessory_unicorn': 'unicorn',
    'accessory_frog_hat': 'frog_hat',
    'accessory_propeller': 'propeller',
    'accessory_snorkel': 'snorkel',
    'accessory_wattle': 'wattle',
    'back_backpack': 'backpack',
    'back_wings': 'wings',
    'back_cape': 'cape',
    'back_jetpack': 'jetpack',
    'accessory_cork_hat': 'cork_hat',
    'accessory_surf_cap': 'surf_cap',
    'accessory_cricket_hat': 'cricket_hat',
    'accessory_galah': 'galah',
    'accessory_cuttlefish': 'cuttlefish',
    'accessory_bilby': 'bilby_ears',
    'accessory_dusty': 'whirlwind',
    'accessory_earmuffs': 'earmuffs',
    'accessory_drift': 'snowdrift',
    'back_skis': 'skis',
    'accessory_rain_hat': 'rain_hat',
    'accessory_twine': 'vine_crown',
    'back_ulysses': 'ulysses',
    'accessory_headlamp': 'headlamp',
    'accessory_zinc': 'zinc',
    'accessory_towel': 'towel',
    'back_surfboard': 'surfboard',
    'back_swag': 'swag',
    'back_shell': 'shell',
    'back_cricket_bat': 'cricket_bat',
    'back_joey': 'joey',
    'accessory_pavlova': 'pavlova',
    'accessory_bee': 'bee',
    'accessory_space_helmet': 'space_helmet',
    'accessory_laurel': 'laurel',
    'accessory_shark': 'shark',
    'accessory_heart_glasses': 'heart_glasses',
    'accessory_goggles': 'goggles',
    'back_guitar': 'guitar',
  };

  @override
  Widget build(BuildContext context) {
    final worn = [
      for (final id in accessoryId.split(','))
        if (wearables[id] case final sheet?) sheet,
    ];
    // Small heroes (the creator shows many at once) decode at half size.
    final small = size * MediaQuery.devicePixelRatioOf(context) <= 160;

    Widget layer(String asset, int row, int rows, [Color? tint]) => ClipRect(
          child: OverflowBox(
            maxWidth: size * 5,
            maxHeight: size * rows,
            alignment: Alignment(
              pose.index / 2 - 1,
              rows == 1 ? 0 : row * 2 / (rows - 1) - 1,
            ),
            child: Image.asset(
              asset,
              width: size * 5,
              height: size * rows,
              fit: BoxFit.fill,
              cacheWidth: small ? 640 : null,
              filterQuality: FilterQuality.medium,
              gaplessPlayback: true,
              excludeFromSemantics: true,
              color: tint,
              colorBlendMode: tint == null ? null : BlendMode.modulate,
              errorBuilder: (_, __, ___) => const SizedBox.shrink(),
            ),
          ),
        );

    final sheet = assetFor(character);
    return SizedBox.square(
      dimension: size,
      child: Stack(
        fit: StackFit.expand,
        children: [
          layer(sheet, 0, 3),
          if (furColor != null) layer(sheet, 1, 3, _soften(furColor!)),
          if (outfitColor != null) layer(sheet, 2, 3, _soften(outfitColor!)),
          for (final sheet in worn)
            layer('assets/images/heroes/$sheet.webp', 0, 1),
        ],
      ),
    );
  }

  /// Pure black would multiply all the shading away.
  static Color _soften(Color c) {
    final hsl = HSLColor.fromColor(c);
    return hsl.lightness < 0.18 ? hsl.withLightness(0.18).toColor() : c;
  }
}
