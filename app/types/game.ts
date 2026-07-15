export type JugCapacity = 10 | 7 | 4;

export interface JugState {
  id: number;
  capacity: JugCapacity;
  currentAmount: number;
}

export interface MoveHistory {
  id: string;
  fromJug: JugCapacity;
  toJug: JugCapacity;
  amountPoured: number;
  timestamp: string;
}

export interface GameStats {
  moves: number;
  bestMoves: string; // e.g. "—"
  levelName: string; // e.g. "LEVEL 7"
  difficultyName: string; // e.g. "Intermediate"
}
