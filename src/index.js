import { human, computer } from "./modules/player.js";
import { renderBoard } from "./modules/renderBoard.js";
import { renderShips } from "./modules/renderShips.js";
import "./styles/styles.css";

const body = document.querySelector("body");
const title = document.createElement("h1");
title.id = "title";
title.textContent = "Battleship!";
body.append(title);

const p1 = human();
const p2 = computer();
p1.gb.placeShip("a", 1, 5);
p1.gb.placeShip("e", 5, 4);
p1.gb.placeShip("c", 6, 3);
p1.gb.placeShip("d", 3, 3);
p1.gb.placeShip("f", 8, 2);

p2.gb.placeShip("a", 3, 5);
p2.gb.placeShip("f", 4, 4);
p2.gb.placeShip("b", 7, 3);
p2.gb.placeShip("c", 1, 3);
p2.gb.placeShip("e", 9, 2);
renderBoard();

const grid1 = document.getElementById("grid1");
const grid2 = document.getElementById("grid2");
renderShips(p1.gb.getShips(), grid1);
renderShips(p2.gb.getShips(), grid2);

grid2.addEventListener("click", (e) => {
  const [pos1, pos2] = e.target.id.slice(e.target.id.length - 2).split("");
  if (p2.gb.receiveAttack(pos1, pos2)) {
    e.target.classList.add("hit");
  } else {
    e.target.classList.add("missed");
  }
  const [coord1, coord2] = p2.randomPlay();
  const target = document.getElementById(`grid1${coord1}${coord2}`);
  console.log(coord1, coord2);
  if (p1.gb.receiveAttack(coord1, coord2)) {
    target.classList.add("hit");
  } else {
    target.classList.add("missed");
  }

  if (p2.gb.allShipsSunk()) alert("P1 Wins");
  if (p1.gb.allShipsSunk()) alert("P2 Wins");
});

// c1.style.display = "none"
