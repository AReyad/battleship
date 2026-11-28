import Gameboard from '../src/gameboard.js'

test("Create new gameboard instance", () => {
  const gameboard = new Gameboard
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