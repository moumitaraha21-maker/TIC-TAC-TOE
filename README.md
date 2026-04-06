# Tic Tac Toe - Multi Grid

A modern, feature-rich Tic Tac Toe game with multiple grid sizes (3×3, 4×4, 5×5) and AI opponent.

## Features

- **Multiple Grid Sizes**: Play on 3×3, 4×4, or 5×5 grids
- **Game Modes**: 
  - Player vs AI (with Easy, Medium, Hard difficulty)
  - Player vs Player (local multiplayer)
- **Smart AI**: Uses Minimax algorithm with alpha-beta pruning
- **Persistent Stats**: Track your wins, losses, and draws
- **Leaderboard**: Compete for the top spot
- **Modern UI**: Beautiful, responsive design with animations
- **Local Storage**: All stats saved locally in your browser

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:3000`

## How to Play

1. Enter your name
2. Choose grid size (3×3, 4×4, or 5×5)
3. Select game mode (vs AI or vs Player)
4. If playing vs AI, choose difficulty
5. Click cells to make your move
6. First to get a complete row, column, or diagonal wins!

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **LocalStorage** - Data persistence

## Project Structure

```
├── components/
│   ├── Board.tsx          # Game board component
│   └── Scoreboard.tsx     # Score display component
├── services/
│   ├── gameLogic.ts       # Game rules and AI logic
│   └── storageService.ts  # LocalStorage management
├── types.ts               # TypeScript type definitions
├── App.tsx                # Main application component
├── index.tsx              # Application entry point
├── index.html             # HTML template
└── vite.config.ts         # Vite configuration
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

MIT