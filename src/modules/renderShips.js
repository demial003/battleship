const renderShips = (ships, container) => {
  let occupied = Object.keys(ships).map((el) => el.split(",").join(""));
  console.log(occupied);
  //   const shipWrapper = document.createElement("div");
  for (let coord of occupied) {
    const cell = document.getElementById(`${container.id}${coord}`);
    console.log(cell);
    cell.classList.add("occupied");
  }
};

export { renderShips };
