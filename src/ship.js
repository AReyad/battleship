export default class Ship {
  #hitsCount = 0;
  #shipLength;

  constructor(length) {
    this.#shipLength = length;
  }

  get length() {
    return this.#shipLength;
  }

  get hits() {
    return this.#hitsCount;
  }

  hit() {
    if (this.isSunk()) return;
    this.#hitsCount++;
  }

  isSunk() {
    if (this.length == this.#hitsCount) return true;

    false;
  }

  resetHits() {
    this.#hitsCount = 0;
  }
}