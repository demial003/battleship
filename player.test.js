import { human, computer } from "./src/modules/player";
test("players have their own gameboard", () => {
  const p1 = human();
  p1.gb.placeShip("a", 1, 2);
  expect(p1.gb.allShipsSunk()).toBe(false);
});

test("computer can make random plays", () => {
  const p1 = computer();
  const p2 = human();
  const [pos1, pos2] = p1.randomPlay();
  p2.gb.receiveAttack(pos1, pos2);
  expect(p2.gb.getMissed()).toContainEqual([pos1, pos2]);
});
