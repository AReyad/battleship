export default class Ship {
  #hitsCount = 0;
  constructor(length) {
    this.length = length;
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
}