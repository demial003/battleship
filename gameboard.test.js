import { gameboard } from "./src/modules/gameboard.js";
import { ship } from "./src/modules/ship.js";

test("placing ships on gameboard", () => {
  const gb = gameboard();
  gb.placeShip("a", 1, 4);
  expect(gb.getShips()[["a", 1]].getLength()).toBe(4);
});

test("ships can recieve attacks", () => {
  const gb = gameboard();
  gb.placeShip("a", 1, 1);
  gb.receiveAttack("a", 1);
  expect(gb.getShips()[["a", 1]].isSunk()).toBe(true);
});

test("attack on ships greater than size 1", () => {
  const gb = gameboard();
  gb.placeShip("a", 1, 4);
  gb.receiveAttack("a", 1);
  gb.receiveAttack("b", 1);
  gb.receiveAttack("c", 1);
  gb.receiveAttack("d", 1);
  expect(gb.getShips()[["a", 1]].isSunk()).toBe(true);
});

test("missed attacks are stored properly", () => {
  const gb = gameboard();
  gb.placeShip("a", 1, 1);
  gb.receiveAttack("b", 1);
  gb.receiveAttack("c", 1);
  expect(gb.getMissed()).toStrictEqual([
    ["b", 1],
    ["c", 1],
  ]);
});

test("checking if all of a boards ships are sunk", () => {
  const gb = gameboard();
  gb.placeShip("a", 1, 1);
  gb.placeShip("f", 1, 2);
  gb.receiveAttack("a", 1);
  gb.receiveAttack("f", 1);
  gb.receiveAttack("g", 1);

  expect(gb.allShipsSunk()).toBe(true);
});

test("gameboard rejects invalid positions", () => {
  const gb = gameboard();
  const spy = jest.spyOn(global.console, "log");
  gb.placeShip("z", 33);
  expect(spy).toHaveBeenCalledWith("Please enter a valid coordinate");
});
