import React, { useState, useEffect } from 'react';
import { GameState, GridSize, GameMode, Difficulty } from './types';
import { GameLogic } from './gameLogic';
import { StorageService } from './Storageservice';
import Board from './Board';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: GameLogic.createEmptyBoard(3),
    currentPlayer: 'X',
    gameStatus: 'playing',
    winner: null,
    winningLine: null,
    gridSize: 3,
    gameMode: 'pvp',
    difficulty: 'Medium',
    scores: StorageService.getScores()
  });

  const [showSettings, setShowSettings] = useState(true);
  const [isAIThinking, setIsAIThinking] = useState(false);

  useEffect(() => {
    if (
      gameState.gameMode === 'ai' &&
      gameState.currentPlayer === 'O' &&
      gameState.gameStatus === 'playing' &&
      !isAIThinking
    ) {
      setIsAIThinking(true);
      setTimeout(() => {
        const aiMove = GameLogic.makeAIMove(
          gameState.board,
          gameState.difficulty!,
          'X'
        );
        if (aiMove) {
          handleCellClick(aiMove[0], aiMove[1]);
        }
        setIsAIThinking(false);
      }, 500);
    }
  }, [gameState.currentPlayer, gameState.gameMode, gameState.gameStatus]);

  const handleCellClick = (row: number, col: number) => {
    if (gameState.board[row][col] !== null || gameState.gameStatus !== 'playing') {
      return;
    }

    const newBoard = gameState.board.map(r => [...r]);
    newBoard[row][col] = gameState.currentPlayer;

    const { status, winner, line } = GameLogic.getGameStatus(newBoard, gameState.gridSize);

    const newScores = { ...gameState.scores };
    if (status === 'won' && winner) {
      newScores[winner]++;
      StorageService.saveScores(newScores);
    } else if (status === 'draw') {
      newScores.draws++;
      StorageService.saveScores(newScores);
    }

    setGameState({
      ...gameState,
      board: newBoard,
      currentPlayer: gameState.currentPlayer === 'X' ? 'O' : 'X',
      gameStatus: status,
      winner,
      winningLine: line,
      scores: newScores
    });
  };

  const startNewGame = (gridSize: GridSize, gameMode: GameMode, difficulty?: Difficulty) => {
    setGameState({
      board: GameLogic.createEmptyBoard(gridSize),
      currentPlayer: 'X',
      gameStatus: 'playing',
      winner: null,
      winningLine: null,
      gridSize,
      gameMode,
      difficulty,
      scores: gameState.scores
    });
    setShowSettings(false);
  };

  const resetGame = () => {
    setGameState({
      ...gameState,
      board: GameLogic.createEmptyBoard(gameState.gridSize),
      currentPlayer: 'X',
      gameStatus: 'playing',
      winner: null,
      winningLine: null
    });
  };

  const resetScores = () => {
    const newScores = { X: 0, O: 0, draws: 0 };
    StorageService.saveScores(newScores);
    setGameState({
      ...gameState,
      scores: newScores
    });
  };

  if (showSettings) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
        <div className="text-center mb-10">
          <h1 className="text-6xl font-black text-white mb-2 font-sans">
            TIC <span className="text-blue-500">TAC</span> TOE
          </h1>
          <p className="text-slate-400 text-sm">Choose your game settings</p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur p-8 rounded-3xl w-full max-w-md border border-slate-700">
          <div className="mb-6">
            <label className="block text-slate-300 text-sm font-bold mb-3 uppercase tracking-wider">
              Grid Size
            </label>
            <div className="grid grid-cols-3 gap-3">
              {([3, 4, 5] as GridSize[]).map((size) => (
                <button
                  key={size}
                  onClick={() => setGameState({ ...gameState, gridSize: size })}
                  className={`py-3 rounded-xl font-bold transition-all ${
                    gameState.gridSize === size
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  {size}×{size}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-slate-300 text-sm font-bold mb-3 uppercase tracking-wider">
              Game Mode
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setGameState({ ...gameState, gameMode: 'pvp' })}
                className={`py-3 rounded-xl font-bold transition-all ${
                  gameState.gameMode === 'pvp'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                2 Players
              </button>
              <button
                onClick={() => setGameState({ ...gameState, gameMode: 'ai' })}
                className={`py-3 rounded-xl font-bold transition-all ${
                  gameState.gameMode === 'ai'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                vs AI
              </button>
            </div>
          </div>

          {gameState.gameMode === 'ai' && (
            <div className="mb-6">
              <label className="block text-slate-300 text-sm font-bold mb-3 uppercase tracking-wider">
                AI Difficulty
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setGameState({ ...gameState, difficulty: diff })}
                    className={`py-3 rounded-xl font-bold text-sm transition-all ${
                      gameState.difficulty === diff
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={() => startNewGame(gameState.gridSize, gameState.gameMode, gameState.difficulty)}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-xl transition-all shadow-xl uppercase tracking-widest"
          >
            Start Game
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col p-4 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
      <div className="max-w-4xl mx-auto w-full">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => setShowSettings(true)}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <i className="fas fa-cog mr-2"></i> Settings
          </button>
          <div className="text-center">
            <h2 className="text-3xl font-black text-white">
              {gameState.gridSize}×{gameState.gridSize} Grid
            </h2>
            <p className="text-slate-400 text-sm">
              {gameState.gameMode === 'ai' ? `vs AI (${gameState.difficulty})` : '2 Players'}
            </p>
          </div>
          <button
            onClick={resetScores}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <i className="fas fa-redo mr-2"></i> Reset Scores
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 text-center border border-blue-500/30">
            <div className="text-blue-400 text-4xl font-black mb-1">{gameState.scores.X}</div>
            <div className="text-slate-400 text-sm font-bold">Player X</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 text-center border border-slate-700">
            <div className="text-slate-400 text-4xl font-black mb-1">{gameState.scores.draws}</div>
            <div className="text-slate-400 text-sm font-bold">Draws</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 text-center border border-red-500/30">
            <div className="text-red-400 text-4xl font-black mb-1">{gameState.scores.O}</div>
            <div className="text-slate-400 text-sm font-bold">Player O</div>
          </div>
        </div>

        <div className="mb-6 text-center">
          {gameState.gameStatus === 'playing' ? (
            <div className="text-2xl font-bold text-white">
              {isAIThinking ? (
                <span className="text-slate-400 animate-pulse">AI is thinking...</span>
              ) : (
                <>
                  Current Turn:{' '}
                  <span className={gameState.currentPlayer === 'X' ? 'text-blue-400' : 'text-red-400'}>
                    {gameState.currentPlayer}
                  </span>
                </>
              )}
            </div>
          ) : gameState.gameStatus === 'won' ? (
            <div className="text-3xl font-black">
              <span className={gameState.winner === 'X' ? 'text-blue-400' : 'text-red-400'}>
                Player {gameState.winner} Wins! 🎉
              </span>
            </div>
          ) : (
            <div className="text-3xl font-black text-slate-400">It's a Draw! 🤝</div>
          )}
        </div>

        <Board
          board={gameState.board}
          gridSize={gameState.gridSize}
          winningLine={gameState.winningLine}
          onCellClick={handleCellClick}
          disabled={gameState.gameStatus !== 'playing' || isAIThinking}
        />

        {gameState.gameStatus !== 'playing' && (
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={resetGame}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3 rounded-xl transition-all"
            >
              Play Again
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="bg-slate-700 hover:bg-slate-600 text-white font-bold px-8 py-3 rounded-xl transition-all"
            >
              New Game
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;