export default class Gameboard {
  #boardSize = 10;
  #board;
  constructor() {
    this.#board = this.#createBoard();
  }

  #createBoard() {
    return new Array(this.#boardSize).fill(new Array(this.#boardSize));
  }

  get board() {
    return this.#board.slice(0);
  }
}