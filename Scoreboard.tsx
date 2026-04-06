import React from 'react';
import { Player } from './types';

interface ScoreboardProps {
  playerXName: string;
  playerOName: string;
  currentPlayer: Player;
  moveCount: number;
  gridSize: number;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ 
  playerXName, 
  playerOName, 
  currentPlayer, 
  moveCount,
  gridSize 
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto mb-6">
      <div className="glass-card rounded-2xl p-6">
        <div className="grid grid-cols-3 gap-4 items-center">
          {/* Player X */}
          <div className={`text-center p-4 rounded-xl transition-all ${
            currentPlayer === 'X' 
              ? 'bg-cyan-500/20 border-2 border-cyan-400 scale-105' 
              : 'bg-slate-800/50 border-2 border-transparent'
          }`}>
            <div className="text-cyan-400 text-3xl font-black mb-2">X</div>
            <div className="text-slate-300 text-sm font-semibold">{playerXName}</div>
          </div>

          {/* Info */}
          <div className="text-center">
            <div className="text-slate-400 text-xs font-bold uppercase mb-1">Move</div>
            <div className="text-white text-2xl font-black">{moveCount}</div>
            <div className="text-slate-500 text-xs mt-1">{gridSize}×{gridSize} Grid</div>
          </div>

          {/* Player O */}
          <div className={`text-center p-4 rounded-xl transition-all ${
            currentPlayer === 'O' 
              ? 'bg-rose-500/20 border-2 border-rose-400 scale-105' 
              : 'bg-slate-800/50 border-2 border-transparent'
          }`}>
            <div className="text-rose-400 text-3xl font-black mb-2">O</div>
            <div className="text-slate-300 text-sm font-semibold">{playerOName}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;
