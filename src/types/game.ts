/** Lifecycle of a single round, driven by `useGameState`. */
export type GameState = "selecting" | "ready" | "playing" | "finished";

export type AnswerStatus = "correct" | "skipped";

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

/** A built-in word pack, as returned by `GET /api/packs`. */
export interface Pack {
  /** File name without `.txt`, e.g. `uc-davis-trivia`. */
  id: string;
  /** Human-readable title, e.g. `UC Davis Trivia`. */
  name: string;
}

/** A pack the player types in on the home screen. Lives in memory only. */
export interface CustomPack {
  id: string;
  name: string;
  items: string[];
}
