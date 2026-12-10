/**
 * Campus rank ladder shown on the results screen.
 * A round earns the highest rank whose `min` is ≤ its number of correct answers.
 * Edit names, thresholds and headlines here — keep the list sorted by `min`.
 */
export type RankIcon = "pin" | "bike" | "bus" | "egg" | "mustang";

export interface Rank {
  name: string;
  /** Badge icon on the results screen (see RankBadge). */
  icon: RankIcon;
  /** Minimum correct answers to earn this rank. */
  min: number;
  /** Big 3D headline on the results screen. */
  headline: string;
}

export const RANKS: readonly Rank[] = [
  { name: "Lost on the Quad", icon: "pin", min: 0, headline: "Even the cows were rooting for you." },
  { name: "Bike Circle Survivor", icon: "bike", min: 3, headline: "You made it through. Barely." },
  { name: "Unitrans Regular", icon: "bus", min: 5, headline: "Solid ride. Next stop: glory." },
  { name: "Egghead", icon: "egg", min: 7, headline: "Big brain energy." },
  { name: "Gunrock", icon: "mustang", min: 10, headline: "Udderly legendary." },
];

export interface RankResult {
  rank: Rank;
  /** 1-based position on the ladder. */
  level: number;
  /** The next rank up, or null at the top. */
  next: Rank | null;
}

export function rankFor(correct: number): RankResult {
  let index = 0;
  RANKS.forEach((rank, i) => {
    if (correct >= rank.min) index = i;
  });
  return { rank: RANKS[index], level: index + 1, next: RANKS[index + 1] ?? null };
}
