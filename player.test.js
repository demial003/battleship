import { human, computer } from "./src/modules/player";
test("players have their own gameboard", () => {
  const p1 = human();
  p1.gb.placeShip("a", 1, 2);
  expect(p1.gb.allShipsSunk()).toBe(false);
});
