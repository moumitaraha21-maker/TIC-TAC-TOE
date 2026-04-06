import React from 'react';
import { CellValue, GridSize } from './types';

interface BoardProps {
  board: CellValue[][];
  gridSize: GridSize;
  onCellClick: (row: number, col: number) => void;
  winningLine: number[][] | null;
  disabled: boolean;
}

const Board: React.FC<BoardProps> = ({ board, gridSize, onCellClick, winningLine, disabled }) => {
  const isWinningCell = (row: number, col: number): boolean => {
    if (!winningLine) return false;
    return winningLine.some(([r, c]) => r === row && c === col);
  };

  const getCellSize = () => {
    switch (gridSize) {
      case 3: return 'w-24 h-24 text-4xl';
      case 4: return 'w-20 h-20 text-3xl';
      case 5: return 'w-16 h-16 text-2xl';
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div 
        className="grid gap-2 p-4 bg-slate-800/50 rounded-2xl"
        style={{ 
          gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
        }}
      >
        {board.map((row, rowIndex) => (
          row.map((cell, colIndex) => (
            <button
              key={`${rowIndex}-${colIndex}`}
              onClick={() => onCellClick(rowIndex, colIndex)}
              disabled={disabled || cell !== null}
              className={`
                ${getCellSize()}
                bg-slate-700 
                hover:bg-slate-600 
                disabled:hover:bg-slate-700
                rounded-xl 
                font-black 
                transition-all 
                duration-200
                ${cell === 'X' ? 'text-cyan-400' : cell === 'O' ? 'text-rose-400' : 'text-slate-500'}
                ${isWinningCell(rowIndex, colIndex) ? 'bg-emerald-600 scale-110 shadow-lg shadow-emerald-500/50' : ''}
                ${!disabled && cell === null ? 'hover:scale-105 cursor-pointer' : ''}
                disabled:cursor-not-allowed
              `}
            >
              {cell || ''}
            </button>
          ))
        ))}
      </div>
    </div>
  );
};

export default Board;
