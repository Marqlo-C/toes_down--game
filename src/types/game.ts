/** Lifecycle of a single round, driven by `useGameState`. */
export type GameState = "selecting" | "ready" | "playing" | "finished";

export type AnswerStatus = "correct" | "skipped";

/** One prompt in a round, tagged with the pack it came from. */
export interface Card {
  text: string;
  /** Display name of the source pack, shown as a chip during play. */
  pack: string;
}

export interface AnsweredItem {
  text: string;
  status: AnswerStatus;
}

export interface GameScore {
  correct: number;
  skipped: number;
  items: AnsweredItem[];
}

/** Just the totals, which is all the results screen needs. */
export type ScoreSummary = Pick<GameScore, "correct" | "skipped">;

/** Tile colors available to packs (see `PACK_COLORS` in PackSelection). */
export type PackColor = "gold" | "cream" | "blue" | "slate";

/** A built-in word pack, as returned by `GET /api/packs`. */
export interface Pack {
  /** File name without `.txt`, e.g. `uc-davis-trivia`. */
  id: string;
  /** Human-readable title, e.g. `UC Davis Trivia`. */
  name: string;
  /** Short label on the tile, e.g. `Aggie only`. */
  tag?: string;
  /** Home-screen section, e.g. `UC Davis` or `Classics`. */
  group?: string;
  color?: PackColor;
}

/** A pack the player types in on the home screen. Lives in memory only. */
export interface CustomPack {
  id: string;
  name: string;
  items: string[];
}
