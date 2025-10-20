import { human, computer } from "./modules/player.js";
import { renderBoard } from "./modules/renderBoard.js";
import { renderShips } from "./modules/renderShips.js";
import "./styles/styles.css";

const p1 = human();
const p2 = computer();
p1.gb.placeShip("a", 1, 4);
p1.gb.placeShip("f", 1, 4);
p1.gb.placeShip("a", 5, 4);
p1.gb.placeShip("f", 5, 2);

p2.gb.placeShip("a", 3, 4);
p2.gb.placeShip("f", 4, 4);
p2.gb.placeShip("a", 1, 4);
p2.gb.placeShip("f", 2, 2);
renderBoard();

const c1 = document.getElementById("board1");
const c2 = document.getElementById("board2");
renderShips(p1.gb.getShips(), c1);
renderShips(p2.gb.getShips(), c2);

c1.addEventListener("click", (e) => {
  const coords = e.target.id.slice(e.target.id.length - 2).split("");
  if (p1.gb.receiveAttack(coords[0], Number(coords[1]))) {
    e.target.classList.add("hit");
  } else {
    e.target.classList.add("missed");
  }

  if (p1.gb.allShipsSunk()) alert("P2 Wins");
});

c2.addEventListener("click", (e) => {
  const coords = e.target.id.slice(e.target.id.length - 2).split("");
  if (p2.gb.receiveAttack(coords[0], Number(coords[1]))) {
    e.target.classList.add("hit");
  } else {
    e.target.classList.add("missed");
  }

  if (p2.gb.allShipsSunk()) alert("P1 Wins");
});

// c1.style.display = "none"
