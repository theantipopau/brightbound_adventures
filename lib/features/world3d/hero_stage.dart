import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/features/shop/wardrobe.dart';
import 'package:brightbound_adventures/features/world3d/world3d_frame.dart';
import 'package:brightbound_adventures/ui/widgets/animated_character.dart';
import 'package:brightbound_adventures/ui/widgets/hero_sprite.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

/// The hero in 3D, to turn with a finger while they are being made. The drawn
/// hero stands in until the 3D one is ready, and wherever there is no 3D.
class HeroStage extends StatefulWidget {
  const HeroStage({
    super.key,
    required this.character,
    required this.skinColor,
    required this.outfitId,
    required this.worn,
    this.act,
  });

  final String character;
  final String skinColor;
  final String outfitId;

  /// What [Avatar.accessoryId] holds: ids with commas between.
  final String worn;

  /// `cheer` or `voice`, with a number that changes each time it is asked for.
  final (String, int)? act;

  @override
  State<HeroStage> createState() => _HeroStageState();
}

class _HeroStageState extends State<HeroStage> {
  World3DSend? _send;
  bool _posed = false;
  bool _failed = false;

  @override
  void didUpdateWidget(HeroStage old) {
    super.didUpdateWidget(old);
    _pose(act: widget.act == old.act ? null : widget.act?.$1);
  }

  void _pose({String? act}) => _send?.call('pose', {
        ...stageLook(
          character: widget.character,
          skinColor: widget.skinColor,
          outfitId: widget.outfitId,
          worn: widget.worn,
        ),
        'act': act,
        'sound': context.read<AudioManager>().isSfxEnabled,
        'reduceMotion': MediaQuery.of(context).disableAnimations,
      });

  void _onMessage(String type, Map<String, Object?> data, World3DSend reply) {
    if (!mounted) return;
    switch (type) {
      case 'ready':
        _send = reply;
        _pose();
      case 'posed':
        setState(() => _posed = true);
      case 'failed':
        debugPrint('3D hero unavailable: ${data['why']}');
        _send = null;
        setState(() => _failed = true);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Stack(
      fit: StackFit.expand,
      children: [
        if (kIsWeb && !_failed) World3DFrame(onMessage: _onMessage),
        if (!_posed || _failed)
          ColoredBox(
            color: Theme.of(context).colorScheme.surface,
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: FittedBox(
                child: AnimatedCharacter(
                  character: widget.character,
                  skinColor: widget.skinColor,
                  outfitId: widget.outfitId,
                  accessoryId: widget.worn,
                  size: 160,
                  animation: widget.act?.$1 == 'cheer'
                      ? CharacterAnimation.celebrating
                      : CharacterAnimation.idle,
                ),
              ),
            ),
          ),
      ],
    );
  }
}

/// A hero as `tool/world3d` needs it.
Map<String, Object?> stageLook({
  required String character,
  required String skinColor,
  required String outfitId,
  required String worn,
}) {
  String trait(ShopCategory kind) => traitOf(worn, kind).id.split('_').last;
  return {
    'hero': character,
    'skin': skinColor,
    'outfit': ShopDatabase.find(outfitId)?.color,
    'wears': [
      for (final id in worn.split(','))
        if (HeroSprite.wearables[id] case final model?) model,
    ],
    'face': trait(ShopCategory.looks),
    'voice': trait(ShopCategory.voices),
    'joy': trait(ShopCategory.cheers),
  };
}
