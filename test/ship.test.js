import Ship from '../src/ship.js'

test("Create a new ship instance", () => {
  const ship = new Ship(2);
  expect(ship).toBeInstanceOf(Ship);
})

test("Untouched ship has 0 hits", () => {
  const ship = new Ship(1);
  expect(ship.hits).toEqual(0);
})

test("A ship hit once has 1 hit", () => {
  const ship = new Ship(1);
  ship.hit();
  
  expect(ship.hits).toEqual(1);
})

test("Ship sinks when its hits are equal to its length", () => {
  const ship = new Ship(2);
  ship.hit();
  ship.hit();
  
  expect(ship.isSunk()).toBeTruthy();
})

test("Ship doesn't sink when its hits are less than its length", () => {
  const ship = new Ship(2);
  ship.hit();
  
  expect(ship.isSunk()).toBeFalsy();
})