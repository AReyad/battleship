import Player from '../src/player.js'

test("Create a new player instance", () => {
  const player = new Player;
  expect(player).toBeInstanceOf(Player);
});