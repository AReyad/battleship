import Gameboard from '../src/gameboard.js'

test("Create new gameboard instance", () => {
  const gameboard = new Gameboard;
  expect(gameboard).toBeInstanceOf(Gameboard);
});

test("Gameboard is initialized with a 10x10 2d array", () => {
  const gameboard = new Gameboard;
  expect(gameboard.board).toBeInstanceOf(Array);
  expect(gameboard.board.length).toEqual(10);
  for(const i in gameboard.board) {
    expect(gameboard.board[i].length).toEqual(10);
  };
});

test("Add ship on the board with two valid coords (start, end) places ship", () => {
  const startCoord = [0, 1];
  const endCoord = [0, 3];
  const gameboard = new Gameboard;
  const shipName = "submarine";
  const result = gameboard.addShip(startCoord, endCoord, shipName);
  expect(result).toBe("Placed successfully!");
  expect(gameboard.getCellValue([0,1])).toBe(shipName);
  expect(gameboard.getCellValue([0,2])).toBe(shipName);
  expect(gameboard.getCellValue([0,3])).toBe(shipName);
});

test("Adding a ship on the board with two invalid coords fails (Coords less than shiplength)", () => {
  const startCoord = [0, 1];
  const endCoord = [0, 2];
  const gameboard = new Gameboard;
  const shipName = "submarine";
  const result = gameboard.addShip(startCoord, endCoord, shipName);
  expect(result).toBeFalsy();
  expect(gameboard.getCellValue([0,1])).toBeUndefined();
  expect(gameboard.getCellValue([0,2])).toBeUndefined();
  expect(gameboard.getCellValue([0,3])).toBeUndefined();
});

test("Adding a ship on the board with two invalid coords fails (Coords more than shiplength)", () => {
  const startCoord = [0, 1];
  const endCoord = [0, 4];
  const gameboard = new Gameboard;
  const shipName = "submarine";
  const result = gameboard.addShip(startCoord, endCoord, shipName);
  expect(result).toBeFalsy();
  expect(gameboard.getCellValue([0,1])).toBeUndefined();
  expect(gameboard.getCellValue([0,2])).toBeUndefined();
  expect(gameboard.getCellValue([0,3])).toBeUndefined();
  expect(gameboard.getCellValue([0,4])).toBeUndefined();
});

test("Adding a ship on the board with two invalid coords fails (Coords out of board's bounds)", () => {
  const startCoord = [0, 7];
  const endCoord = [0, 10];
  const gameboard = new Gameboard;
  const shipName = "battleship";
  const result = gameboard.addShip(startCoord, endCoord, shipName);
  expect(result).toBeFalsy();
  expect(gameboard.getCellValue([0,7])).toBeUndefined();
  expect(gameboard.getCellValue([0,8])).toBeUndefined();
  expect(gameboard.getCellValue([0,9])).toBeUndefined();
  expect(gameboard.getCellValue([0,1])).toBeUndefined();
});

test("Adding a ship on the board with invalid name fails", () => {
  const startCoord = [0, 7];
  const endCoord = [0, 10];
  const gameboard = new Gameboard;
  const shipName = "titanic";
  const result = gameboard.addShip(startCoord, endCoord, shipName);
  expect(result).toBeFalsy();
  expect(gameboard.getCellValue([0,7])).toBeUndefined();
  expect(gameboard.getCellValue([0,8])).toBeUndefined();
  expect(gameboard.getCellValue([0,9])).toBeUndefined();
  expect(gameboard.getCellValue([0,1])).toBeUndefined();
});

test("When cell is empty it's undefined", () => {
  const gameboard = new Gameboard;
  expect(gameboard.getCellValue([0,0])).toBeUndefined();
})