import 'dart:math';

/// The rules of a boss battle, with no drawing.
///
/// Right answers take one point of boss health and fill the star power.
/// A full star power buys a choice: a mega hit, or a heart back.
class BossFight {
  BossFight({required int level, int extraHearts = 0, this.megaHit = 2})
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
  int bossHealth = bossMaxHealth;
  int power = 0;

  bool get won => bossHealth <= 0;
  bool get lost => hearts <= 0;
  bool get powerReady => power >= powerCost && !won && !lost;
  bool get canHeal => powerReady && hearts < maxHearts;

  void answer({required bool correct}) {
    if (won || lost) return;
    if (correct) {
      bossHealth--;
      power = min(powerCost, power + 1);
    } else {
      hearts--;
    }
  }

  void useMegaHit() {
    if (!powerReady) return;
    power = 0;
    bossHealth = max(0, bossHealth - megaHit);
  }

  void useHeal() {
    if (!canHeal) return;
    power = 0;
    hearts++;
  }
}
