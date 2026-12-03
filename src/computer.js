import Player from "./player.js"

export default class Computer extends Player {
  #attackedCoords = [];

  attackCoord() {
    let coord;
    do {
      coord = [Math.floor(Math.random() * (this.board.size)), Math.floor(Math.random() * (this.board.size))];
    } while(this.#attackedAlready(coord) );
    this.#attackedCoords.push(coord);
    return coord;
  }

  #attackedAlready(coord) {
    return this.#attackedCoords.some((attackedCoord) => attackedCoord.every((value, index) => coord[index] == value));
  }

  resetAttackedCoords() {
    this.#attackedCoords = [];
  }
}