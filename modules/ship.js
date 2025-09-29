const ship = (len) => {
  let length = len;
  let hits = 0;
  let sunk = false;

  const hit = () => {
    ++hits;
  };

  const isSunk = () => {
    sunk = hits === length;
    return sunk;
  };

  const getHits = () => hits;

  const getLength = () => length;

  return { hit, getHits, isSunk, getLength };
};

module.exports = { ship };
