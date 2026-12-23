import 'package:brightbound_adventures/ui/themes/ink_tokens.dart';
import 'package:flutter/material.dart';
import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/core/models/avatar.dart';
import 'package:brightbound_adventures/ui/widgets/animated_character.dart';

/// The child's own hero with [item] tried on.
Widget heroWearing(ShopItem item, Avatar avatar, {required double size}) =>
    AnimatedCharacter(
      character: avatar.baseCharacter,
      skinColor:
          item.category == ShopCategory.fur ? item.color! : avatar.skinColor,
      outfitId:
          item.category == ShopCategory.outfits ? item.id : avatar.outfitId,
      accessoryId: item.category.isWorn
          ? ShopDatabase.dress(avatar.accessoryId, item, on: true)
          : avatar.accessoryId,
      size: size,
    );

/// Modern shop item card with animations and hover effects
class ModernShopItemCard extends StatefulWidget {
  final ShopItem item;
  final bool owned;
  final bool canAfford;
  final VoidCallback? onTap;

  /// Models clothes and accessories; other items show their emoji.
  final Avatar? avatar;

  const ModernShopItemCard({
    super.key,
    required this.item,
    required this.owned,
    required this.canAfford,
    this.onTap,
    this.avatar,
  });

  @override
  State<ModernShopItemCard> createState() => _ModernShopItemCardState();
}

class _ModernShopItemCardState extends State<ModernShopItemCard>
    with SingleTickerProviderStateMixin {
  late AnimationController _pulseController;
  bool _isHovered = false;

  @override
  void initState() {
    super.initState();
    _pulseController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1500),
    );
    // Affordable-but-unowned items breathe gently so the child can see at
    // a glance what their money can actually buy. Started once here;
    // the build gates the pulse amplitude on purchase state.
    _pulseController.repeat(reverse: true);
  }

  @override
  void dispose() {
    _pulseController.dispose();
    super.dispose();
  }

  Widget _picture() {
    final item = widget.item;
    final avatar = widget.avatar;
    if (avatar == null || _colourless(item)) {
      return Text(item.emoji, style: const TextStyle(fontSize: 50));
    }
    return FittedBox(child: heroWearing(item, avatar, size: 120));
  }

  static bool _colourless(ShopItem item) =>
      !item.category.isWorn && item.color == null;

  @override
  Widget build(BuildContext context) {
    final isPurchased = widget.owned;
    final need = widget.item.need;
    final canAfford = need == null && widget.canAfford;
    final categoryColor =
        InkTokens.dark(ShopHelper.getCategoryColor(widget.item.category));

    return MouseRegion(
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: AnimatedBuilder(
        animation: _pulseController,
        child: _picture(),
        builder: (context, child) {
          // Only affordable, unowned items breathe — owned ones rest and
          // locked ones stay still behind their lock overlay.
          final pulse =
              (!isPurchased && canAfford) ? _pulseController.value * 0.05 : 0.0;

          return GestureDetector(
            onTap: widget.onTap,
            child: AnimatedContainer(
              duration: const Duration(milliseconds: 200),
              transform: Matrix4.diagonal3Values(
                _isHovered ? 1.05 : 1.0 + pulse,
                _isHovered ? 1.05 : 1.0 + pulse,
                1.0,
              ),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(20),
                gradient: LinearGradient(
                  colors: isPurchased
                      ? [
                          Colors.green.shade800,
                          Colors.green.shade800,
                        ]
                      : [
                          categoryColor.withValues(
                              alpha: _isHovered ? 0.9 : 0.8),
                          categoryColor.withValues(
                              alpha: _isHovered ? 0.7 : 0.6),
                        ],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                boxShadow: [
                  BoxShadow(
                    color: (isPurchased ? Colors.green : categoryColor)
                        .withValues(alpha: _isHovered ? 0.5 : 0.3),
                    blurRadius: _isHovered ? 16 : 10,
                    offset: const Offset(0, 4),
                    spreadRadius: _isHovered ? 2 : 0,
                  ),
                ],
              ),
              child: ClipRRect(
                borderRadius: BorderRadius.circular(20),
                child: Stack(
                  children: [
                    // Background pattern
                    Positioned.fill(
                      child: Opacity(
                        opacity: 0.1,
                        child: CustomPaint(
                          painter: _ShopCardPatternPainter(
                            icon: ShopHelper.getCategoryIcon(
                                widget.item.category),
                          ),
                        ),
                      ),
                    ),

                    // Main content
                    Padding(
                      padding: const EdgeInsets.all(12),
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          // Top: Category badge and owned check
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              // Category icon
                              Container(
                                padding: const EdgeInsets.all(6),
                                decoration: BoxDecoration(
                                  color: Colors.white.withValues(alpha: 0.3),
                                  borderRadius: BorderRadius.circular(8),
                                ),
                                child: Icon(
                                  ShopHelper.getCategoryIcon(
                                      widget.item.category),
                                  color: Colors.white,
                                  size: 14,
                                ),
                              ),

                              // Owned badge
                              if (isPurchased)
                                Container(
                                  padding: const EdgeInsets.all(4),
                                  decoration: const BoxDecoration(
                                    color: Colors.white,
                                    shape: BoxShape.circle,
                                  ),
                                  child: Icon(
                                    Icons.check,
                                    color: Colors.green.shade800,
                                    size: 14,
                                  ),
                                ),
                            ],
                          ),

                          // Center: Item emoji
                          Expanded(
                            child: Center(
                              child: Transform.scale(
                                scale: _isHovered ? 1.1 : 1.0,
                                child: child,
                              ),
                            ),
                          ),

                          // Bottom: Name and price
                          Column(
                            children: [
                              // Item name
                              Text(
                                widget.item.name,
                                style: const TextStyle(
                                  color: Colors.white,
                                  fontWeight: FontWeight.bold,
                                  fontSize: 13,
                                ),
                                textAlign: TextAlign.center,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                              ),
                              const SizedBox(height: 6),

                              // Price or owned button
                              Container(
                                width: double.infinity,
                                padding: const EdgeInsets.symmetric(
                                  vertical: 6,
                                ),
                                decoration: BoxDecoration(
                                  color: isPurchased
                                      ? Colors.white.withValues(alpha: 0.9)
                                      : (canAfford
                                          ? Colors.amber
                                          : Colors.black54),
                                  borderRadius: BorderRadius.circular(12),
                                  boxShadow: [
                                    BoxShadow(
                                      color:
                                          Colors.black.withValues(alpha: 0.2),
                                      blurRadius: 4,
                                      offset: const Offset(0, 2),
                                    ),
                                  ],
                                ),
                                child: FittedBox(
                                  fit: BoxFit.scaleDown,
                                  child: Row(
                                    mainAxisAlignment: MainAxisAlignment.center,
                                    children: isPurchased
                                        ? [
                                            Icon(
                                              Icons.check_circle,
                                              color: Colors.green.shade800,
                                              size: 16,
                                            ),
                                            const SizedBox(width: 4),
                                            Text(
                                              'Yours',
                                              style: TextStyle(
                                                color: Colors.green.shade800,
                                                fontWeight: FontWeight.bold,
                                                fontSize: 13,
                                              ),
                                            ),
                                          ]
                                        : [
                                            if (!canAfford) ...[
                                              const Icon(
                                                Icons.lock,
                                                color: Colors.white,
                                                size: 14,
                                              ),
                                              const SizedBox(width: 4),
                                            ],
                                            Text(
                                              need == null
                                                  ? money(widget.item.starCost)
                                                  : 'Earn it',
                                              style: TextStyle(
                                                color: canAfford
                                                    ? Colors.brown.shade800
                                                    : Colors.white,
                                                fontWeight: FontWeight.bold,
                                                fontSize: 14,
                                              ),
                                            ),
                                          ],
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
        },
      ),
    );
  }
}

class _ShopCardPatternPainter extends CustomPainter {
  final IconData icon;

  _ShopCardPatternPainter({required this.icon});

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = Colors.white
      ..style = PaintingStyle.fill;

    // Draw decorative circles
    for (int i = 0; i < 5; i++) {
      for (int j = 0; j < 5; j++) {
        canvas.drawCircle(
          Offset(
            size.width * (i + 0.5) / 5,
            size.height * (j + 0.5) / 5,
          ),
          4,
          paint,
        );
      }
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
