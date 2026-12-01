import Player from "./player.js"

export default class Computer extends Player {
  #attackedCoords = [];

  attackCoord() {
    let coord;
    do {
      coord = [Math.floor(Math.random() * (this.board.size - 1)), Math.floor(Math.random() * (this.board.size - 1))];
    } while(this.#attackedCoords.includes(coord));
    this.#attackedCoords.push(coord);
    return coord;
  }
}