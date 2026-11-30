import Ship from "./ship.js";

export default class Gameboard {
  #boardSize = 10;
  #board;
  #shipsList;
  #placedShips = 0;
  #sankShips = 0;
  #maxShips = 5;

  constructor() {
    this.#board = this.#createBoard();
    this.#shipsList = this.#createShips();
  };

  #createBoard() {
    return Array.from(Array(this.#boardSize), () => new Array(this.#boardSize));
  };

  get board() {
    return this.#board.slice(0);
  };

  get size() {
    return this.#boardSize;
  };

  addShip(start, end, shipName) {
    if(this.#placedShips == this.#maxShips) return false;
    const ship = this.#findShip(shipName);
    if(!ship || !this.#isValidShipPlacement(start, end, ship.length)) return false;
    const [startRow, startCol] = [start[0], start[1]];
    for(let i = 0; i < ship.length; i++) {
      if(startRow == end[0]) this.#updateCell([startRow, startCol + i], shipName);
      if(startCol == end[1]) this.#updateCell([startRow + i, startCol], shipName);
    }
    this.#placedShips++;
    return "Placed successfully!";
  };

  #isValidShipPlacement(startCoord, endCoord, shipLength) {
    if(!this.#areValidCoords(startCoord, endCoord, shipLength)) return false;
    const [startRow, startCol] = [startCoord[0], startCoord[1]];
    const endRow = endCoord[0];
    const isRowShip = startRow == endRow ? true : false;
    // Checks if each coord is empty to place a ship
    for(let i = 0; i < shipLength; i++) {
      if(isRowShip && !this.#isEmptyCell([startRow, startCol + i])) return false;
      if(!isRowShip && !this.#isEmptyCell([startRow + i, startCol])) return false;
    }
    return true;
  };

  #isEmptyCell(coord) {
    return this.#board[coord[0]][coord[1]] == undefined;
  };

  #areValidCoords(startCoord, endCoord, shipLength) {
    const [startRow, startCol] = [startCoord[0], startCoord[1]];
    const [endRow, endCol] = [endCoord[0], endCoord[1]];
    if(!this.#isValidCoord(startCoord) || !this.#isValidCoord(endCoord)) return false;
    // Checks if the two coords match the ship length
    if(startCol == endCol && (endRow - startRow) + 1 == shipLength) return true;
    if(startRow == endRow && (endCol - startCol) + 1 == shipLength) return true;
    return false;
  };

  #isValidCoord(coord) {
    // Checks if a coord is out of the board's bounds
    if (coord[0] >= this.#boardSize || coord[0] < 0) return false;
    if (coord[1] >= this.#boardSize || coord[1] < 0) return false;
    return true;
  };

  #createShips() {
    return {
      destroyer: new Ship(2),
      submarine: new Ship(3),
      crusier: new Ship(3),
      battleship: new Ship(4),
      carrier: new Ship(5)
    };
  };

  #findShip(name) {
    return this.#shipsList[name];
  };

  #updateCell(coord, value) {
    return this.#board[coord[0]][coord[1]] = value;
  };

  getCellValue(coord) {
    return this.#board[coord[0]][coord[1]];
  };

  receiveAttack(coord) {
    if(!this.#isValidCoord(coord)) return false;
    if(this.getCellValue(coord) == "miss" || this.getCellValue(coord) == "hit") return false;
    if(this.#isEmptyCell(coord)) return this.#updateCell(coord, "miss");
    if(this.#IsShipCell(coord)) {
      const ship = this.#findShip(this.getCellValue(coord));
      ship.hit();
      this.#updateCell(coord, "hit");
      if(ship.isSunk()) this.#sankShips++;
    };
    return "Attack received";
  };

  get sankShipsCount() {
    return this.#sankShips;
  };

  #IsShipCell(coord) {
    return Object.keys(this.#shipsList).includes(this.getCellValue(coord));
  };

  get placedShipsCount() {
    return this.#placedShips;
  };

  #randomizeShipPlacement(shipName) {
    const ship = this.#findShip(shipName);
    const steps = ship.length - 1;
    let startCoord, endCoord1, endCoord2;
    while(true) {
     startCoord = this.#generateRandomCoord(steps);
     // end coord for a row ship
     endCoord1 = [startCoord[0], startCoord[1] + steps];
     // end coord for a column ship
     endCoord2 = [startCoord[0] + steps, startCoord[1]];
     if(this.addShip(startCoord, endCoord1, shipName)) return;
     if(this.addShip(startCoord, endCoord2, shipName)) return;
    };
  };

  randomizeShipsPlacement() {
    this.#resetBoard();
    for(const ship in this.#shipsList) {
      this.#randomizeShipPlacement(ship);
    };
  };

  #generateRandomCoord() {
    let coord;
    do {
      coord = [Math.floor(Math.random() * (this.#boardSize - 1)), Math.floor(Math.random() * (this.#boardSize - 1))];
    } while(!this.#isEmptyCell(coord));
    return coord;
  };

  #resetBoard() {
    this.#sankShips = 0;
    this.#placedShips = 0;
    this.#board = this.#createBoard();
  }
}