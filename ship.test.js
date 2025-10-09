import { ship } from "./src/modules/ship";

test("ship hit function", () => {
  const s1 = ship(4);
  s1.hit();
  expect(s1.getHits()).toBe(1);
});

test("ship isSunk function", () => {
  const s2 = ship(4);
  s2.hit();
  s2.hit();
  s2.hit();
  s2.hit();
  expect(s2.isSunk()).toBe(true);
});
