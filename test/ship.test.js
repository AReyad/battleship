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


test("Ship with a length of 1 is a destroyer", () => {
  const ship = new Ship(1);
  
  expect(ship.category).toEqual("destroyer");
})

test("Ship with a length of 2 is a submarine", () => {
  const ship = new Ship(2);
  
  expect(ship.category).toEqual("submarine");
})

test("Ship with a length of 3 is a crusier", () => {
  const ship = new Ship(3);
  
  expect(ship.category).toEqual("crusier");
})

test("Ship with a length of 4 is a battleship", () => {
  const ship = new Ship(4);
  
  expect(ship.category).toEqual("battleship");
})
