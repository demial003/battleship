import { gameboard } from "./modules/gameboard";
import { ship } from "./modules/ship";
test("placing ships on gameboard", () => {
  const gb = gameboard();
  gb.placeShip("a", 1, 4);
  const s1 = ship(4);
  expect(gb.getShips()[s1]).toStrictEqual(["a", 1]);
});
