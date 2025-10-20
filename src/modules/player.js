import { gameboard } from "./gameboard";
const human = () => {
  const gb = gameboard();
  return { gb };
};

const computer = () => {
  const gb = gameboard();
  const used = {};

  const randomPlay = () => {
    let pos1;
    let pos2;
    do {
      pos1 = String.fromCharCode(Math.random() * (107 - 97) + 97);
      pos2 = Math.floor(Math.random() * 10 + 1);
    } while (Object.hasOwn(used, [pos1, pos2]));
    used[[pos1, pos2]] = null;
    return [pos1, pos2];
  };

  return { gb, randomPlay };
};

export { computer, human };
