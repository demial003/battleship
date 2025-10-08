import { gameboard } from "./gameboard";
const human = () => {
  const gb = gameboard();
  return { gb };
};

const computer = () => {
  const gb = gameboard();

  return { gb };
};

module.exports = { computer, human };
