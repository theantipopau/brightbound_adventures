import 'package:brightbound_adventures/core/models/index.dart';
import 'package:brightbound_adventures/core/services/index.dart';
import 'package:brightbound_adventures/features/world3d/world3d_view.dart';
import 'package:brightbound_adventures/features/world3d/world_stars.dart';
import 'package:brightbound_adventures/features/world_map/models/world_map_view_model.dart';
import 'package:brightbound_adventures/ui/screens/world_map_screen.dart'
    deferred as map;
import 'package:brightbound_adventures/ui/widgets/later.dart';
import 'package:brightbound_adventures/ui/widgets/loading_screen.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Where a child plays: the 3D world, or the illustrated map for those who
/// chose it, use a screen reader or are not on the web. The map is large, so
/// only they download it.
class WorldScreen extends StatefulWidget {
  const WorldScreen({super.key});

  @override
  State<WorldScreen> createState() => _WorldScreenState();
}

class _WorldScreenState extends State<WorldScreen> {
  static const _prefers3DKey = 'prefers_3d_world';
  static const _model = WorldMapViewModel(zones: ZoneCatalog.zones);

  bool? _in3D = kIsWeb ? null : false;
  String _at = ZoneCatalog.zones.first.id;
  int? _open;
  late final AudioManager _audio = context.read<AudioManager>();

  @override
  void initState() {
    super.initState();
    if (_in3D == null) Future.microtask(_start);
  }

  Future<void> _start() async {
    if (!mounted) return;
    final skills = context.read<SkillProvider>();
    _audio.playMenuMusic();
    if (!skills.isInitialized && !skills.isInitializing) {
      await skills.initializeSkills();
    }
    await countWorldStars(skills);
    final prefs = await SharedPreferences.getInstance();
    if (!mounted) return;
    final screenReader = MediaQuery.of(context).accessibleNavigation;
    setState(
        () => _in3D = !screenReader && (prefs.getBool(_prefers3DKey) ?? true));
  }

  Future<void> _leave({required bool chosen}) async {
    if (!mounted) return;
    setState(() => _in3D = false);
    if (!chosen) return;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_prefers3DKey, false);
  }

  /// A cheer when the stars open one more island, but not at the start.
  void _cheer(int stars) {
    final open =
        ZoneCatalog.zones.where((z) => stars >= z.requiredStars).length;
    if (_open != null && open > _open!) _audio.playUnlock();
    _open = open;
  }

  @override
  void dispose() {
    if (kIsWeb) _audio.stopMusic();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (_in3D == false) {
      return Later(map.loadLibrary, () => map.WorldMapScreen(flat: true));
    }
    return Scaffold(
      body: Consumer2<AvatarProvider, SkillProvider>(
        builder: (context, avatars, skills, _) {
          if (_in3D == null || !skills.isInitialized || !avatars.hasAvatar) {
            return const LoadingScreen();
          }
          final stars = _model.calculateTotalStars(skills);
          _cheer(stars);
          return World3DView(
            zones: ZoneCatalog.zones,
            totalStars: stars,
            startZoneId: _at,
            onZoneReached: (id) => _at = id,
            onExit: _leave,
          );
        },
      ),
    );
  }
}
