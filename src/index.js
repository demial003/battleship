import { human, computer } from "./modules/player.js";
import { renderBoard } from "./modules/renderBoard.js";
import "./styles/styles.css";

const p1 = human();
const p2 = computer();
renderBoard();
