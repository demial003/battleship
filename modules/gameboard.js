import { ship } from "./ship";
const gameboard = () => {
  const ships = {};
  const missed = [];

  const placeShip = (pos1, pos2, len) => {` `
    const s1 = ship(len);
    ships[s1] = [pos1, pos2];
  };

  const getShips = () => ships;

  return { placeShip, getShips };
};

module.exports = { gameboard };
