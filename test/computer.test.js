import Computer from "../src/computer.js";

test("Create new computer instance", () => {
  const computer = new Computer;
  expect(computer).toBeInstanceOf(Computer);
});

test("Generate new attack coord", () => {
  const computer = new Computer;
  const attackCoord = computer.attackCoord();
  expect(attackCoord).toBeInstanceOf(Array);
  expect(attackCoord.length).toEqual(2);
});