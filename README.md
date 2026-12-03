
# Battleship

A browser-based implementation of the **[Battleship](https://en.wikipedia.org/wiki/Battleship_(game))** game, as part of **[The Odin Project](https://www.theodinproject.com/lessons/javascript-battleship)** curriculum.

**[Live Demo](https://areyad.github.io/battleship/)**

## About the Project

Battleship is a strategy game where the goal is to sink all your opponent's ships before they sink yours.

This project features a player-versus-computer game where you take turns attacking each other's boards. Ships are placed randomly, and the computer selects random coordinates for its attacks.

The project focuses on practicing JavaScript fundamentals, object-oriented programming, modular code organization, and test-driven development.

## Ships

Each player has five ships:

| Ship | Length |
|------|--------|
| Destroyer | 2 cells |
| Submarine | 3 cells |
| Cruiser | 3 cells |
| Battleship | 4 cells |
| Carrier | 5 cells |

## How to Play

1. Visit **[Battleship](https://areyad.github.io/battleship/)**.
2. **Randomize** your ships until satisfied or start game with random ships placements.
5. Attack your opponent by clicking any cell on the opponent's board.
6. The computer automatically attacks your board after your turn.
7. Keep attacking until all five ships belonging to one player are sunk.
8. Click **Restart Game** to play again.

### Cell Colors

| Color | Is |
|------------|---------|
| Dark Blue | Your ships |
| Red | Hit |
| Light Blue | Miss |

## Getting Started

### Prerequisites

- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone git@github.com:AReyad/battleship.git
   ```

2. Navigate to the project directory:

   ```bash
   cd battleship
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm start
   ```

## npm Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Starts the Webpack development server. |
| `npm test` | Runs the Jest test suite. |
| `npm run build` | Creates a production build. |
| `npm run deploy` | Deploys the project to GitHub Pages. |
