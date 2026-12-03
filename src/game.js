import Computer from "./computer.js";
import Player from "./player.js";

export default (function() {
  const humanPlayer = new Player;
  const computerPlayer = new Computer;
  const boardSize = 10;


  const randomizeHumanPlayerShips = () => {
    humanPlayer.board.randomizeShipsPlacement();
  }
  
  const start = () => {
    computerPlayer.board.randomizeShipsPlacement();
    if(humanPlayer.board.placedShipsCount < 5) { 
        randomizeHumanPlayerShips();
      };
  };

  const restart = () => {
    computerPlayer.board.resetBoard();
    humanPlayer.board.resetBoard();
    computerPlayer.resetAttackedCoords();
  }

  const attackEnemyBoard = (coord) => {
    return computerPlayer.board.receiveAttack(coord);
  };

  const attackPlayerBoard = () => {
    const coord = computerPlayer.attackCoord();
    const attackResult = humanPlayer.board.receiveAttack(coord);
    return { enemyAttackCoord: coord, enemyAttackResult: attackResult };
  };

  const isGameOver = () => {
    if(humanPlayer.board.allShipsSank() || computerPlayer.board.allShipsSank()) return true;

    return false;
  };

  const getPlayerShips = () => {
    return humanPlayer.board.shipsCoords;
  };

  const getEnemyShips = () => {
    if(!isGameOver()) return;

    return computerPlayer.board.shipsCoords;
  };

  const getBoardSize = () => {
    return boardSize;
  };

  return { start, restart, attackEnemyBoard, attackPlayerBoard, isGameOver, getPlayerShips, getEnemyShips, randomizeHumanPlayerShips, getBoardSize };
})();