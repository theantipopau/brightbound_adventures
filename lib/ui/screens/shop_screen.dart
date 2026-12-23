import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:brightbound_adventures/ui/themes/index.dart';
import 'package:brightbound_adventures/core/services/shop_service.dart';
import 'package:brightbound_adventures/core/services/audio_manager.dart';
import 'package:brightbound_adventures/core/services/avatar_provider.dart';
import 'package:brightbound_adventures/ui/widgets/reward_animations.dart';
import 'package:brightbound_adventures/core/models/shop_item.dart';
import 'package:brightbound_adventures/features/shop/wardrobe.dart';
import 'package:brightbound_adventures/ui/widgets/modern_shop_item_card.dart';

/// The shop and wardrobe for the illustrated map. The 3D world has its own,
/// with the same items, prices and rules.
class ShopScreen extends StatefulWidget {
  const ShopScreen({super.key});

  @override
  State<ShopScreen> createState() => _ShopScreenState();
}

class _ShopScreenState extends State<ShopScreen>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;
  ShopCategory _selectedCategory = ShopCategory.avatarAccessories;
  ChallengeProgress _progress = const {};

  @override
  void initState() {
    super.initState();
    challengeProgress(context).then((progress) {
      if (mounted) setState(() => _progress = progress);
    });
    _tabController = TabController(
      length: ShopCategory.values.length,
      vsync: this,
    );
    _tabController.addListener(() {
      if (_tabController.indexIsChanging) {
        setState(() {
          _selectedCategory = ShopCategory.values[_tabController.index];
        });
      }
    });
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              Colors.purple.shade700,
              Colors.deepPurple.shade900,
            ],
          ),
        ),
        child: SafeArea(
          child: Column(
            children: [
              // Header with star balance
              _buildHeader(),

              _buildInventoryStrip(),

              // Category tabs
              _buildCategoryTabs(),

              // Items grid
              Expanded(
                child: _buildItemsGrid(),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildHeader() {
    return Padding(
      padding: const EdgeInsets.all(20),
      child: Row(
        children: [
          IconButton(
            tooltip: 'Back',
            onPressed: () => Navigator.pop(context),
            icon: const Icon(Icons.arrow_back, color: Colors.white),
            style: IconButton.styleFrom(
              backgroundColor: Colors.white.withValues(alpha: 0.2),
            ),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Text(
              'Shop',
              textScaler:
                  MediaQuery.textScalerOf(context).clamp(maxScaleFactor: 1.3),
              style: const TextStyle(
                color: Colors.white,
                fontSize: 28,
                fontWeight: FontWeight.bold,
              ),
            ),
          ),
          // Money to spend
          Consumer<ShopService>(
            builder: (context, shop, _) {
              return Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 20,
                  vertical: 12,
                ),
                decoration: BoxDecoration(
                  color: Colors.amber,
                  borderRadius: BorderRadius.circular(25),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.amber.withValues(alpha: 0.5),
                      blurRadius: 10,
                      spreadRadius: 2,
                    ),
                  ],
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Text('🪙', style: TextStyle(fontSize: 20)),
                    const SizedBox(width: 8),
                    Text(
                      money(shop.coins),
                      textScaler: MediaQuery.textScalerOf(context)
                          .clamp(maxScaleFactor: 1.3),
                      style: TextStyle(
                        color: InkTokens.on(Colors.amber),
                        fontSize: 20,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ],
                ),
              );
            },
          ),
        ],
      ),
    );
  }

  Widget _buildCategoryTabs() {
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 20),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.1),
        borderRadius: BorderRadius.circular(15),
      ),
      child: TabBar(
        controller: _tabController,
        isScrollable: true,
        indicator: BoxDecoration(
          color: Colors.white.withValues(alpha: 0.3),
          borderRadius: BorderRadius.circular(15),
        ),
        dividerColor: Colors.transparent,
        labelColor: Colors.white,
        unselectedLabelColor: Colors.white,
        tabAlignment: TabAlignment.start,
        tabs: ShopCategory.values.map((category) {
          return Tab(
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  ShopHelper.getCategoryIcon(category),
                  size: 18,
                ),
                const SizedBox(width: 6),
                Text(ShopHelper.getCategoryName(category)),
              ],
            ),
          );
        }).toList(),
      ),
    );
  }

  Widget _buildInventoryStrip() {
    return Consumer2<ShopService, AvatarProvider>(
      builder: (context, shop, avatarProvider, _) {
        final avatar = avatarProvider.avatar;
        final owned = shop.items.where((i) => i.ownedWith(_progress)).length;
        final total = shop.items.length;
        final outfitName = _readableOutfitName(avatar?.outfitId);

        return Padding(
          padding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
          child: LayoutBuilder(
            builder: (context, constraints) {
              final compact = constraints.maxWidth < 720;
              final tiles = [
                _buildGearTile(
                  asset: 'assets/images/inventory.webp',
                  label: 'Your things',
                  value: '$owned of $total',
                  color: Colors.amber,
                  onTap: () => _tabController.animateTo(0),
                ),
                _buildGearTile(
                  asset: 'assets/images/chest_open.webp',
                  label: 'Clothes',
                  value: outfitName,
                  color: Colors.purpleAccent,
                  onTap: () =>
                      _tabController.animateTo(ShopCategory.outfits.index),
                ),
                _buildGearTile(
                  asset: 'assets/images/goldpile.webp',
                  label: 'Every point of XP',
                  value: 'earns you ${money(1)}',
                  color: Colors.orange,
                ),
              ];

              if (compact) {
                return SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  physics: const BouncingScrollPhysics(),
                  child: Row(
                    children: tiles
                        .map(
                          (tile) => Padding(
                            padding: const EdgeInsets.only(right: 10),
                            child: SizedBox(width: 210, child: tile),
                          ),
                        )
                        .toList(),
                  ),
                );
              }

              return Row(
                children: [
                  for (var i = 0; i < tiles.length; i++) ...[
                    Expanded(child: tiles[i]),
                    if (i < tiles.length - 1) const SizedBox(width: 12),
                  ],
                ],
              );
            },
          ),
        );
      },
    );
  }

  Widget _buildGearTile({
    required String asset,
    required String label,
    required String value,
    required Color color,
    VoidCallback? onTap,
  }) {
    return Semantics(
      button: onTap != null,
      label: '$label: $value',
      child: Material(
        color: Colors.transparent,
        borderRadius: BorderRadius.circular(18),
        child: InkWell(
          borderRadius: BorderRadius.circular(18),
          onTap: onTap,
          child: Container(
            constraints: const BoxConstraints(minHeight: 72),
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: 0.14),
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: Colors.white.withValues(alpha: 0.18)),
            ),
            child: Row(
              children: [
                Container(
                  width: 46,
                  height: 46,
                  padding: const EdgeInsets.all(7),
                  decoration: BoxDecoration(
                    color: color.withValues(alpha: 0.20),
                    borderRadius: BorderRadius.circular(14),
                    border: Border.all(
                      color: Colors.white.withValues(alpha: 0.24),
                    ),
                  ),
                  child: Image.asset(
                    asset,
                    fit: BoxFit.contain,
                    filterQuality: FilterQuality.medium,
                    errorBuilder: (_, __, ___) => Icon(
                      Icons.inventory_2_rounded,
                      color: color,
                    ),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        label,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          color: Colors.white,
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        value,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 15,
                          fontWeight: FontWeight.w900,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  String _readableOutfitName(String? outfitId) {
    if (outfitId == null || outfitId.isEmpty) return 'Choose outfit';
    return outfitId
        .replaceFirst('outfit_', '')
        .split('_')
        .map((word) => word.isEmpty
            ? word
            : '${word[0].toUpperCase()}${word.substring(1)}')
        .join(' ');
  }

  Widget _buildItemsGrid() {
    return Consumer2<ShopService, AvatarProvider>(
      builder: (context, shop, avatars, _) {
        final avatar = avatars.avatar;
        final items = [
          for (final item
              in avatar == null ? shop.items : wardrobe(avatar, shop))
            if (item.category == _selectedCategory) item,
        ];

        if (items.isEmpty) {
          return Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Text('📦', style: TextStyle(fontSize: 64)),
                const SizedBox(height: 16),
                Text(
                  'Nothing here yet!',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 20,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ],
            ),
          );
        }

        return GridView.builder(
          padding: const EdgeInsets.all(20),
          gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
            maxCrossAxisExtent: 200,
            mainAxisSpacing: 16,
            crossAxisSpacing: 16,
            mainAxisExtent: 220,
          ),
          itemCount: items.length,
          itemBuilder: (context, index) {
            return ModernShopItemCard(
              item: items[index],
              owned: items[index].ownedWith(_progress),
              canAfford: shop.canAfford(items[index]),
              avatar: avatar,
              onTap: () => _showItemDetails(items[index], shop),
            );
          },
        );
      },
    );
  }

  void _showItemDetails(ShopItem item, ShopService shop) {
    showDialog(
      context: context,
      builder: (dialogContext) {
        final avatarProvider = dialogContext.watch<AvatarProvider>();
        final avatar = avatarProvider.avatar;
        final stays = item.category.stays;
        final isMove = item.category == ShopCategory.emotes ||
            item.category == ShopCategory.home;
        final isEquipped = avatar != null && isOn(item, avatar, shop);
        final owned = item.ownedWith(_progress);

        return AlertDialog(
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(24),
          ),
          contentPadding: const EdgeInsets.all(24),
          content: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 380),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                if (avatar != null &&
                    (item.color != null || item.category.isWorn))
                  // Try it on before buying.
                  heroWearing(item, avatar, size: 90)
                else
                  Text(
                    item.emoji,
                    style: const TextStyle(fontSize: 80),
                  ),
                const SizedBox(height: 16),
                Text(
                  item.name,
                  style: const TextStyle(
                    fontSize: 24,
                    fontWeight: FontWeight.bold,
                  ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 12),
                Text(
                  item.description,
                  style: TextStyle(
                    fontSize: 16,
                    color: Colors.grey[700],
                  ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 16),
                _buildRewardPreview(item, isEquipped: isEquipped),
                const SizedBox(height: 24),
                if (!owned && item.need != null) ...[
                  _buildChallenge(item),
                  const SizedBox(height: 10),
                  TextButton(
                    onPressed: () => Navigator.pop(dialogContext),
                    child: const Text('Close'),
                  ),
                ] else if (!owned) ...[
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      const Text('🪙', style: TextStyle(fontSize: 24)),
                      const SizedBox(width: 8),
                      Text(
                        money(item.starCost),
                        style: const TextStyle(
                          fontSize: 20,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Expanded(
                        child: OutlinedButton(
                          onPressed: () => Navigator.pop(dialogContext),
                          child: const Text('Cancel'),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: ElevatedButton(
                          onPressed: shop.canAfford(item)
                              ? () => _purchaseItem(item, shop)
                              : null,
                          style: ElevatedButton.styleFrom(
                            backgroundColor: Colors.amber,
                            foregroundColor: InkTokens.on(Colors.amber),
                          ),
                          child: const Text('Buy'),
                        ),
                      ),
                    ],
                  ),
                  Padding(
                    padding: const EdgeInsets.only(top: 12),
                    child: Text(
                      shop.canAfford(item)
                          ? 'You have ${money(shop.coins)}. You will have '
                              '${money(shop.coins - item.starCost)} left.'
                          : 'You have ${money(shop.coins)}. You need '
                              '${money(item.starCost - shop.coins)} more.',
                      textAlign: TextAlign.center,
                    ),
                  ),
                ] else ...[
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 20,
                      vertical: 12,
                    ),
                    decoration: BoxDecoration(
                      color: isEquipped
                          ? Colors.indigo
                          : InkTokens.dark(Colors.green),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(
                          isEquipped
                              ? Icons.checkroom_rounded
                              : Icons.check_circle_rounded,
                          color: Colors.white,
                        ),
                        const SizedBox(width: 8),
                        Text(
                          isEquipped ? 'On now' : 'Yours',
                          style: const TextStyle(
                            color: Colors.white,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 14),
                  if (!isMove)
                    SizedBox(
                      width: double.infinity,
                      child: ElevatedButton.icon(
                        // Clothes and fur are swapped, never removed; everything
                        // else can be taken off again.
                        onPressed: isEquipped && stays
                            ? null
                            : () =>
                                _equip(item, dialogContext, on: !isEquipped),
                        icon: const Icon(Icons.checkroom_rounded),
                        label: Text(
                          !isEquipped
                              ? 'Use it'
                              : stays
                                  ? 'Wearing it now'
                                  : 'Take it off',
                        ),
                      ),
                    ),
                  const SizedBox(height: 10),
                  TextButton(
                    onPressed: () => Navigator.pop(dialogContext),
                    child: const Text('Close'),
                  ),
                ],
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _buildRewardPreview(ShopItem item, {required bool isEquipped}) {
    final color = ShopHelper.getCategoryColor(item.category);
    final icon = isEquipped
        ? Icons.check_circle_rounded
        : ShopHelper.getCategoryIcon(item.category);

    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.10),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: color.withValues(alpha: 0.28)),
      ),
      child: Row(
        children: [
          Container(
            width: 38,
            height: 38,
            decoration: BoxDecoration(
              color: color.withValues(alpha: 0.16),
              shape: BoxShape.circle,
            ),
            child: Icon(icon, color: color, size: 20),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Text(
              _rewardImpactText(item, isEquipped: isEquipped),
              style: TextStyle(
                color: Colors.grey.shade800,
                fontWeight: FontWeight.w700,
                height: 1.25,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildChallenge(ShopItem item) {
    final (what, goal) = item.need!;
    final have = (_progress[what] ?? 0).clamp(0, goal);
    return Column(
      children: [
        Text(
          what.ask(goal),
          style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
          textAlign: TextAlign.center,
        ),
        const SizedBox(height: 10),
        LinearProgressIndicator(
          value: have / goal,
          minHeight: 10,
          borderRadius: BorderRadius.circular(5),
        ),
        const SizedBox(height: 6),
        Text('$have of $goal'),
      ],
    );
  }

  String _rewardImpactText(ShopItem item, {required bool isEquipped}) {
    return switch (item.category) {
      ShopCategory.backgrounds => isEquipped
          ? 'This is the sky over your 3D world right now.'
          : 'Changes the sky over your 3D world.',
      ShopCategory.effects => 'Your hero leaves this trail in the 3D world.',
      ShopCategory.looks ||
      ShopCategory.voices ||
      ShopCategory.cheers =>
        'See and hear it in the 3D world.',
      ShopCategory.emotes => 'Press Moves in the 3D world to do this.',
      ShopCategory.home => 'Put this on your island in the 3D world.',
      _ => isEquipped
          ? 'Your hero is wearing this right now.'
          : 'Your hero wears this everywhere in the game.',
    };
  }

  void _purchaseItem(ShopItem item, ShopService shop) async {
    final success = await shop.purchaseItem(item.id);

    if (mounted) {
      Navigator.pop(context);

      if (success) {
        await _setEquipped(item, true);
        // Purchase fanfare: unlock chime + star burst, so spending
        // feels rewarding rather than ending in a bare snackbar.
        AudioManager().playUnlock();
        if (mounted) {
          RewardAnimationOverlay.showStarBurst(context, starCount: 3);
        }
        _showPurchaseSuccess(item);
      } else {
        _showPurchaseError();
      }
    }
  }

  Future<void> _setEquipped(ShopItem item, bool on) async {
    if (!mounted) return;
    await wear(
        item, context.read<AvatarProvider>(), context.read<ShopService>(),
        on: on);
  }

  Future<void> _equip(
    ShopItem item,
    BuildContext dialogContext, {
    required bool on,
  }) async {
    await _setEquipped(item, on);
    if (!dialogContext.mounted) return;
    Navigator.pop(dialogContext);
    if (on) _showEquippedSuccess(item);
  }

  void _showPurchaseSuccess(ShopItem item) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Row(
          children: [
            Text(item.emoji, style: const TextStyle(fontSize: 24)),
            const SizedBox(width: 12),
            Expanded(
              child: Text(
                '${item.name} is yours!',
                style: const TextStyle(fontWeight: FontWeight.bold),
              ),
            ),
          ],
        ),
        backgroundColor: Colors.green.shade800,
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(10),
        ),
      ),
    );
  }

  void _showEquippedSuccess(ShopItem item) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Row(
          children: [
            Text(item.emoji, style: const TextStyle(fontSize: 24)),
            const SizedBox(width: 12),
            Expanded(
              child: Text(
                '${item.name} is on!',
                style: const TextStyle(fontWeight: FontWeight.bold),
              ),
            ),
          ],
        ),
        backgroundColor: Colors.indigo,
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(10),
        ),
      ),
    );
  }

  void _showPurchaseError() {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: const Text('Purchase failed! Please try again.'),
        backgroundColor: Colors.red.shade800,
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(10),
        ),
      ),
    );
  }
}
