export default class Ship {
  #hitsCount = 0;
  #shipLength;
  #shipCategory;

  constructor(length) {
    this.#shipLength = length;
    this.#shipCategory = this.categorizeShip();
  }

  get length() {
    return this.#shipLength;
  }

  get category() {
    return this.#shipCategory;
  }

  get hits() {
    return this.#hitsCount;
  }

  hit() {
    if (this.isSunk()) return;
    this.#hitsCount++;
  }

  categorizeShip() {
    if(this.length == 1) return "destroyer"
    if(this.length == 2) return "submarine"
    if(this.length == 3) return "crusier"

    return "battleship"
  }

  isSunk() {
    if (this.length == this.#hitsCount) return true;

    false;
  }
}