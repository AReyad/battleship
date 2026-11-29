import Ship from "./ship";

export default class Gameboard {
  #boardSize = 10;
  #board;
  #unplacedShips;
  constructor() {
    this.#board = this.#createBoard();
    this.#unplacedShips = this.#createShips();
  };

  #createBoard() {
    return Array.from(Array(this.#boardSize), () => new Array(this.#boardSize));
  };

  get board() {
    return this.#board.slice(0);
  };

  addShip(start, end, shipName) {
    const ship = this.#findShip(shipName);
    if(!ship || !this.#isValidShipPlacement(start, end, ship.length)) return false;
    const [startRow, startCol] = [start[0], start[1]];
    for(let i = 0; i < ship.length; i++) {
      if(startRow == end[0]) this.#updateCell([startRow, startCol + i], shipName);
      if(startRow == end[1]) this.#updateCell([startRow + 1, startCol], shipName);
    }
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
    return this.#unplacedShips[name];
  };

  #updateCell(coord, value) {
    this.#board[coord[0]][coord[1]] = value;
  };

  getCellValue(coord) {
    return this.#board[coord[0]][coord[1]]
  }
}