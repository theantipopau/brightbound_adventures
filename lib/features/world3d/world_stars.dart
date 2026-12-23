import 'package:brightbound_adventures/core/services/skill_provider.dart';
import 'package:brightbound_adventures/features/world3d/world_finds.dart';
import 'package:brightbound_adventures/features/world3d/world_reef.dart';
import 'package:brightbound_adventures/ui/screens/boss_battle_screen.dart';

/// Stars for things a child did, on top of those for skills: one for each
/// finished quest (three on an island), each boss who became a friend and
/// each part of the reef.
///
/// The islands a child has open always hold enough of these to open the next
/// one, so nobody gets stuck. `world_stars_test.dart` checks that.
Future<int> worldStars() async =>
    (await crystalShards()).length +
    (await BossBattleScreen.beaten()).toSet().length +
    ((await reefProgress())['parts'] as int);

Future<void> countWorldStars(SkillProvider skills) async =>
    skills.worldStars = await worldStars();
