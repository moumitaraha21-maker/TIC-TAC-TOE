import { GridSize, CellValue, Player, GameStatus, Difficulty } from './types';

export class GameLogic {
  static createEmptyBoard(size: GridSize): CellValue[][] {
    return this.createEmptyGrid(size);
  }

  static createEmptyGrid(size: GridSize): CellValue[][] {
    return Array(size).fill(null).map(() => Array(size).fill(null));
  }

  static checkWinner(grid: CellValue[][], size: GridSize): { 
    winner: Player | null; 
    winningLine: number[][] | null;
    status: GameStatus;
  } {
    const winLength = size; // Need all cells in a line

    // Check rows
    for (let row = 0; row < size; row++) {
      if (grid[row][0] && grid[row].every(cell => cell === grid[row][0])) {
        return {
          winner: grid[row][0]!,
          winningLine: Array(size).fill(0).map((_, col) => [row, col]),
          status: 'won'
        };
      }
    }

    // Check columns
    for (let col = 0; col < size; col++) {
      const firstCell = grid[0][col];
      if (firstCell && grid.every(row => row[col] === firstCell)) {
        return {
          winner: firstCell,
          winningLine: Array(size).fill(0).map((_, row) => [row, col]),
          status: 'won'
        };
      }
    }

    // Check main diagonal
    const mainDiagFirst = grid[0][0];
    if (mainDiagFirst && grid.every((row, i) => row[i] === mainDiagFirst)) {
      return {
        winner: mainDiagFirst,
        winningLine: Array(size).fill(0).map((_, i) => [i, i]),
        status: 'won'
      };
    }

    // Check anti-diagonal
    const antiDiagFirst = grid[0][size - 1];
    if (antiDiagFirst && grid.every((row, i) => row[size - 1 - i] === antiDiagFirst)) {
      return {
        winner: antiDiagFirst,
        winningLine: Array(size).fill(0).map((_, i) => [i, size - 1 - i]),
        status: 'won'
      };
    }

    // Check for draw
    const isFull = grid.every(row => row.every(cell => cell !== null));
    if (isFull) {
      return { winner: null, winningLine: null, status: 'draw' };
    }

    return { winner: null, winningLine: null, status: 'playing' };
  }

  static getAvailableMoves(grid: CellValue[][]): number[][] {
    const moves: number[][] = [];
    grid.forEach((row, rowIndex) => {
      row.forEach((cell, colIndex) => {
        if (cell === null) {
          moves.push([rowIndex, colIndex]);
        }
      });
    });
    return moves;
  }

  static evaluatePosition(grid: CellValue[][], size: GridSize, player: Player): number {
    const result = this.checkWinner(grid, size);
    
    if (result.winner === player) return 10;
    if (result.winner && result.winner !== player) return -10;
    if (result.status === 'draw') return 0;

    // Heuristic: count potential winning lines
    let score = 0;
    const opponent = player === 'X' ? 'O' : 'X';

    // Check all lines for potential
    const checkLine = (cells: CellValue[]) => {
      const playerCount = cells.filter(c => c === player).length;
      const opponentCount = cells.filter(c => c === opponent).length;
      
      if (opponentCount === 0 && playerCount > 0) score += playerCount;
      if (playerCount === 0 && opponentCount > 0) score -= opponentCount;
    };

    // Rows and columns
    for (let i = 0; i < size; i++) {
      checkLine(grid[i]); // Row
      checkLine(grid.map(row => row[i])); // Column
    }

    // Diagonals
    checkLine(grid.map((row, i) => row[i]));
    checkLine(grid.map((row, i) => row[size - 1 - i]));

    return score;
  }

  static minimax(
    grid: CellValue[][], 
    size: GridSize, 
    depth: number, 
    isMaximizing: boolean, 
    alpha: number, 
    beta: number,
    aiPlayer: Player,
    maxDepth: number
  ): number {
    const result = this.checkWinner(grid, size);
    
    if (result.status === 'won') {
      return result.winner === aiPlayer ? 10 - depth : depth - 10;
    }
    if (result.status === 'draw') return 0;
    if (depth >= maxDepth) return this.evaluatePosition(grid, size, aiPlayer);

    const opponent = aiPlayer === 'X' ? 'O' : 'X';

    if (isMaximizing) {
      let maxEval = -Infinity;
      const moves = this.getAvailableMoves(grid);
      
      for (const [row, col] of moves) {
        grid[row][col] = aiPlayer;
        const eval1 = this.minimax(grid, size, depth + 1, false, alpha, beta, aiPlayer, maxDepth);
        grid[row][col] = null;
        maxEval = Math.max(maxEval, eval1);
        alpha = Math.max(alpha, eval1);
        if (beta <= alpha) break;
      }
      return maxEval;
    } else {
      let minEval = Infinity;
      const moves = this.getAvailableMoves(grid);
      
      for (const [row, col] of moves) {
        grid[row][col] = opponent;
        const eval1 = this.minimax(grid, size, depth + 1, true, alpha, beta, aiPlayer, maxDepth);
        grid[row][col] = null;
        minEval = Math.min(minEval, eval1);
        beta = Math.min(beta, eval1);
        if (beta <= alpha) break;
      }
      return minEval;
    }
  }

  static getBestMove(
    grid: CellValue[][], 
    size: GridSize, 
    player: Player, 
    difficulty: 'Easy' | 'Medium' | 'Hard'
  ): number[] | null {
    const moves = this.getAvailableMoves(grid);
    if (moves.length === 0) return null;

    // Easy: Random move
    if (difficulty === 'Easy') {
      return moves[Math.floor(Math.random() * moves.length)];
    }

    // Medium: 50% best move, 50% random
    if (difficulty === 'Medium' && Math.random() > 0.5) {
      return moves[Math.floor(Math.random() * moves.length)];
    }

    // Hard or Medium (50% chance): Use minimax
    const maxDepth = size === 3 ? 9 : size === 4 ? 4 : 3;
    let bestMove = moves[0];
    let bestValue = -Infinity;

    for (const [row, col] of moves) {
      grid[row][col] = player;
      const moveValue = this.minimax(grid, size, 0, false, -Infinity, Infinity, player, maxDepth);
      grid[row][col] = null;

      if (moveValue > bestValue) {
        bestValue = moveValue;
        bestMove = [row, col];
      }
    }

    return bestMove;
  }

  static getGameStatus(board: CellValue[][], gridSize: GridSize) {
    const result = this.checkWinner(board, gridSize);
    return {
      status: result.status,
      winner: result.winner,
      line: result.winningLine
    };
  }

  static makeAIMove(board: CellValue[][], difficulty: Difficulty, humanPlayer: Player): number[] | null {
    const gridSize = board.length as GridSize;
    const aiPlayer: Player = humanPlayer === 'X' ? 'O' : 'X';
    const boardCopy = board.map((row) => [...row]);
    return this.getBestMove(boardCopy, gridSize, aiPlayer, difficulty);
  }
}
