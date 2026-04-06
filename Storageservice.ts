import { PlayerStats, LeaderboardEntry, Scores } from './types';

const STATS_KEY = 'tictactoe_player_stats';
const LEADERBOARD_KEY = 'tictactoe_leaderboard';
const SCORES_KEY = 'tictactoe_scores';

export class StorageService {
  static getScores(): Scores {
    const data = localStorage.getItem(SCORES_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return { X: 0, O: 0, draws: 0 };
  }

  static saveScores(scores: Scores): void {
    localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  }

  static getStats(): PlayerStats {
    const data = localStorage.getItem(STATS_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return {
      name: 'Player',
      gamesPlayed: 0,
      wins: 0,
      losses: 0,
      draws: 0
    };
  }

  static saveStats(stats: PlayerStats): void {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    this.updateLeaderboard(stats);
  }

  static getLeaderboard(): LeaderboardEntry[] {
    const data = localStorage.getItem(LEADERBOARD_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return [];
  }

  static updateLeaderboard(stats: PlayerStats): void {
    let leaderboard = this.getLeaderboard();
    
    // Find existing entry
    const existingIndex = leaderboard.findIndex(entry => entry.name === stats.name);
    
    const winRate = stats.gamesPlayed > 0 
      ? (stats.wins / stats.gamesPlayed) * 100 
      : 0;

    const newEntry: LeaderboardEntry = {
      name: stats.name,
      wins: stats.wins,
      gamesPlayed: stats.gamesPlayed,
      winRate: parseFloat(winRate.toFixed(1))
    };

    if (existingIndex >= 0) {
      leaderboard[existingIndex] = newEntry;
    } else {
      leaderboard.push(newEntry);
    }

    // Sort by wins, then by win rate
    leaderboard.sort((a, b) => {
      if (b.wins !== a.wins) return b.wins - a.wins;
      return b.winRate - a.winRate;
    });

    // Keep top 10
    leaderboard = leaderboard.slice(0, 10);

    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
  }

  static resetStats(): void {
    localStorage.removeItem(STATS_KEY);
  }

  static resetLeaderboard(): void {
    localStorage.removeItem(LEADERBOARD_KEY);
  }
}
