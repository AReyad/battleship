import Game from './game.js'

export default (() => {
  let isBoardDisabled = true;

  const createBoard = (boardSize) => {
    const boardDiv = document.createElement("div");
    boardDiv.classList.add("board");
    for(let i = 0; i < boardSize; i++) {
      for(let j = 0; j < boardSize; j++) {
        const boardCell = document.createElement("div");
        boardCell.classList.add("cell");
        boardCell.dataset.row = i;
        boardCell.dataset.col = j;
        boardDiv.appendChild(boardCell);
      };
    };
    return boardDiv;
  };

  const displayBoard = (board, parentEle) => {
    document.querySelector(`.${parentEle}`).appendChild(board);
  }

  const findCell = (boardElement, coord) => {
    return boardElement.querySelector(`[data-row='${coord[0]}'][data-col='${coord[1]}']`);
  }

  const displayShip = (boardElement, className, shipsCoords) => {
    for(const coord of shipsCoords) {
      const cell = findCell(boardElement, coord);
      cell.classList.add(className);
    };
  };

  const displayShips = (boardElement, ships) => {
    for(const ship in ships) {
      displayShip(boardElement, "ship", ships[ship].coords);
    };
  };

  const resetShipCells = (boardElement) => {
    const shipCells = boardElement.querySelectorAll(`.ship`);
    shipCells.forEach(cell => {
      cell.classList.remove("ship")
    });
  };

  const resetBoard = (boardElement) => {
    const cells = boardElement.querySelectorAll('.cell');
    cells.forEach(cell => {
      cell.style.pointerEvents = 'auto';
      cell.className = 'cell';
    });
  };
  
  const createBtn = (content) => {
    const btn = document.createElement('button');
    btn.textContent = content;
    btn.classList.add("btn")
    return btn;
  };

  const createRandomizeShipsBtn = (boardElement) => {
    const btn = createBtn("Randomize ships");
    btn.addEventListener("click", () => {
      resetShipCells(boardElement, "ship");
      Game.randomizeHumanPlayerShips();
      displayShips(boardElement, Game.getPlayerShips());
    });
    return btn;
  };

  const createStartGameBtn = () => {
    const btn = createBtn("Start game");
    btn.classList.add("safe")
    btn.addEventListener("click", () => {
      updateGameStatus("Make play", "Pick a cell from opponent's board to attack");
      computerBoardEle.classList.add("active")
      Game.start();
      hideBtn(randomizeBtn);
      hideBtn(startGameBtn);
      showBtn(restartGameBtn);
      displayShips(humanBoardEle, Game.getPlayerShips());
      isBoardDisabled = false;
    });
    return btn;
  };

  const createRestartGameBtn = () => {
    const btn = createBtn("Restart game");
    btn.classList.add("dangerous")
    btn.addEventListener("click", () => {
      updateGameStatus();
      Game.restart();
      showBtn(randomizeBtn);
      showBtn(startGameBtn);
      hideBtn(restartGameBtn);
      resetBoard(humanBoardEle);
      resetBoard(computerBoardEle);
      disableBoard(computerBoardEle);
    })
    return btn;
  };
  
  const showBtn = (btn) => {
    document.querySelector(".btns").appendChild(btn);
  };

  const hideBtn = (btn) => {
    btn.remove();
  };

  const revealCell = (attackResult, cell) => {
    if(attackResult == "miss") return cell.classList.add("miss");
    return cell.classList.add("hit");
  };

  const activateBoards = (enemyBoardElement, playerBoardElement) => {
    enemyBoardElement.addEventListener("click", (e) => {
      if(e.target == e.currentTarget || isBoardDisabled) return;

      // player attack
      const enemyCell = e.target;
      const playerAttackCoord = [parseInt(enemyCell.dataset.row), parseInt(enemyCell.dataset.col)];
      const playerAttackResult = Game.attackEnemyBoard(playerAttackCoord);
      revealCell(playerAttackResult, enemyCell);
      enemyCell.style.pointerEvents = 'none';
      if(Game.isGameOver()) return endGame("human");

      // enemy attack
      const { enemyAttackCoord, enemyAttackResult } = Game.attackPlayerBoard();
      const playerCell = findCell(playerBoardElement, enemyAttackCoord);
      revealCell(enemyAttackResult, playerCell);
      if(Game.isGameOver()) return endGame("computer");
    });
  };

  const disableBoard = (board) => {
      board.classList.remove("active")
      isBoardDisabled = true;
  }

  const endGame = (winner) => {
    disableBoard(computerBoardEle);
    const { heading, message } = winnerMessage(winner);
    updateGameStatus(heading, message);
    displayShips(computerBoardEle, Game.getEnemyShips());
  };

  const winnerMessage = (winner) => {
    if(winner == "human") return { heading: "You won!", message: "You annihilated the enemy's ships!"}
    return { heading: "You lost!", message: "All of your ships have been annihilated!"}
  };

  const showInitialScreen = () => {
    showBtn(randomizeBtn);
    showBtn(startGameBtn);
    displayBoard(humanBoardEle, "player-board");
    displayBoard(computerBoardEle, "enemy-board");
    updateGameStatus();
  };

  const updateGameStatus = (heading = initialGameStatus["heading"], message = initialGameStatus["message"]) => {
    const gameStatusDiv = document.querySelector(".game-status");
    const gameStatusHeading = gameStatusDiv.querySelector("h2");
    const gameStatusPara = gameStatusDiv.querySelector("p");
    gameStatusHeading.textContent = heading;
    gameStatusPara.textContent = message;
  }

  const humanBoardEle = createBoard(Game.getBoardSize());
  const computerBoardEle = createBoard(Game.getBoardSize());
  const randomizeBtn = createRandomizeShipsBtn(humanBoardEle);
  const startGameBtn = createStartGameBtn();
  const restartGameBtn = createRestartGameBtn();
  const initialGameStatus = {heading: "Ready?", message: "Start game with random ship placements or randomize until you are satisfied."}
  activateBoards(computerBoardEle, humanBoardEle);

  return { showInitialScreen }
})();
