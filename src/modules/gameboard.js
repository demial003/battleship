import { ship } from "./ship";
const gameboard = () => {
  const ships = {};
  const missed = [];

  const placeShip = (pos1, pos2, len) => {
    if (!validPos(pos1, pos2)) {
      console.log("Please enter a valid coordinate");
    } else {
      const s1 = ship(len);
      ships[[pos1, pos2]] = s1;

      for (let i = 1; i < len; i++) {
        ships[[String.fromCharCode(pos1.charCodeAt(0) + i), pos2]] = s1;
      }
    }
  };

  const getShips = () => ships;
  const getMissed = () => missed;

  const receiveAttack = (pos1, pos2) => {
    if (ships.hasOwnProperty([pos1, pos2])) {
      ships[[pos1, pos2]].hit();
      return true;
    } else {
      missed.push([pos1, pos2]);
      return false;
    }
  };

  const allShipsSunk = () => {
    let s = [...new Set(Object.values(ships))];
    for (let ship of s) {
      if (!ship.isSunk()) return false;
    }
    return true;
  };

  const validPos = (pos1, pos2) => {
    if (pos1.length > 1) {
      return false;
    } else if (
      !(
        pos1.toUpperCase().charCodeAt(0) >= 65 &&
        pos1.toUpperCase().charCodeAt(0) <= 74
      )
    ) {
      return false;
    } else if (pos2 < 1 || pos2 > 10) {
      return false;
    }
    return true;
  };

  return { placeShip, getShips, receiveAttack, getMissed, allShipsSunk };
};

export { gameboard };
