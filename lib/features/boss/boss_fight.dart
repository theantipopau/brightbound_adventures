import 'dart:math';

/// The rules of a boss battle, with no drawing.
///
/// Right answers take one point of boss health and fill the star power.
/// A full star power buys a choice: a mega hit, or a heart back.
///
/// A rematch has a [rank] from 1 to 3. Each adds a star to the boss and a
/// move: 1 is a bubble that soaks up one right answer, 2 is a dare, and 3 has
/// a second bubble.
class BossFight {
  BossFight(
      {required int level,
      int extraHearts = 0,
      this.megaHit = 2,
      this.rank = 0})
      : maxHearts = heartsFor(level) + extraHearts,
        hearts = heartsFor(level) + extraHearts;

  static const bossMaxHealth = 8;
  static const powerCost = 3;

  /// Levelling up makes the hero tougher.
  static int heartsFor(int level) => level >= 10 ? 5 : (level >= 5 ? 4 : 3);

  /// Boss health one mega hit takes.
  final int megaHit;
  final int maxHearts;
  int hearts;
  final int rank;
  late final int maxHealth = bossMaxHealth + rank;
  late int bossHealth = maxHealth;

  /// Boss health at which each bubble goes up.
  late final _bubbles = [if (rank > 0) maxHealth ~/ 2 + 1, if (rank > 2) 2];

  /// A right answer pops this instead of taking a star.
  bool bubble = false;

  /// The boss offers a harder question worth two stars, every third turn.
  bool get dares => rank > 1 && _turns % 3 == 1 && !won && !lost;
  int _turns = 0;
  int power = 0;

  bool get won => bossHealth <= 0;
  bool get lost => hearts <= 0;
  bool get powerReady => power >= powerCost && !won && !lost;
  bool get canHeal => powerReady && hearts < maxHearts;

  void answer({required bool correct, int worth = 1}) {
    if (won || lost) return;
    _turns++;
    if (correct) {
      _hit(worth);
      power = min(powerCost, power + 1);
    } else {
      hearts--;
    }
  }

  void useMegaHit() {
    if (!powerReady) return;
    power = 0;
    _hit(megaHit);
  }

  void _hit(int stars) {
    if (bubble) {
      bubble = false;
      return;
    }
    bossHealth = max(0, bossHealth - stars);
    if (won || _bubbles.isEmpty || bossHealth > _bubbles.first) return;
    _bubbles.removeAt(0);
    bubble = true;
  }

  void useHeal() {
    if (!canHeal) return;
    power = 0;
    hearts++;
  }
}
