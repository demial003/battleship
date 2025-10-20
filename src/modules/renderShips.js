const renderShips = (ships, container) => {
  let occupied = Object.keys(ships).map((el) => el.split(",").join(""));

  //   const shipWrapper = document.createElement("div");
  for (let coord of occupied) {
    const cell = document.getElementById(`${container.id}${coord}`);

    cell.classList.add("occupied");
  }
};

export { renderShips };
