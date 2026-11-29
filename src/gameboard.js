import Ship from "./ship";

export default class Gameboard {
  #boardSize = 10;
  #board;
  constructor() {
    this.#board = this.#createBoard();
  }

  #createBoard() {
    return Array.from(Array(this.#boardSize), () => new Array(this.#boardSize));
  }

  get board() {
    return this.#board.slice(0);
  }
}