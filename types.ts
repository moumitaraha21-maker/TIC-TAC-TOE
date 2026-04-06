export type GridSize = 3 | 4 | 5;
export type Player = 'X' | 'O';
export type CellValue = Player | null;
export type GameMode = 'pvp' | 'ai';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type GameStatus = 'playing' | 'won' | 'draw';

export interface Scores {
  X: number;
  O: number;
  draws: number;
}

export interface GameState {
  board: CellValue[][];
  currentPlayer: Player;
  gameStatus: GameStatus;
  winner: Player | null;
  winningLine: number[][] | null;
  gridSize: GridSize;
  gameMode: GameMode;
  difficulty?: Difficulty;
  scores: Scores;
}

export interface PlayerStats {
  name: string;
  gamesPlayed: number;
  wins: number;
  losses: number;
  draws: number;
}

export interface LeaderboardEntry {
  name: string;
  wins: number;
  gamesPlayed: number;
  winRate: number;
}
