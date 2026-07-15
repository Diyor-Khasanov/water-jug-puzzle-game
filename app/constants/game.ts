import { JugState } from "../types/game";

export const INITIAL_JUG_STATES: JugState[] = [
  { id: 1, capacity: 10, currentAmount: 10 },
  { id: 2, capacity: 7, currentAmount: 0 },
  { id: 3, capacity: 4, currentAmount: 0 },
];

export const GAME_CONSTANTS = {
  LEVEL_NAME: "LEVEL 7",
  DIFFICULTY: "Intermediate",
  OBJECTIVE_TEXT: "Measure exactly 4L of water.",
  TARGET_AMOUNT: 4,
  BEST_MOVES_STR: "—",
  BEST_MOVES_CAPS: "4L / 7L / 10L",
};
