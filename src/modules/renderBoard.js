const renderBoard = () => {
  const body = document.querySelector("body");

  const boards = document.createElement("div");
  boards.id = "boards";
  body.appendChild(boards);

  const c1 = document.createElement("div");
  c1.id = "board1";
  const c2 = document.createElement("div");
  c2.id = "board2";

  boards.appendChild(c1);
  boards.appendChild(c2);

  const header1 = document.createElement("h2");
  header1.textContent = "Player 1";
  const grid1 = document.createElement("div");
  grid1.id = "grid1";

  const header2 = document.createElement("h2");
  header2.textContent = "Player 2";
  const grid2 = document.createElement("div");
  grid2.id = "grid2";

  c1.appendChild(header1);
  c1.appendChild(grid1);
  c2.appendChild(header2);
  c2.appendChild(grid2);

  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.id = "grid1" + String.fromCharCode("a".charCodeAt(0) + j) + (i + 1);
      grid1.appendChild(cell);
    }
  }

  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.id = "grid2" + String.fromCharCode("a".charCodeAt(0) + j) + (i + 1);
      grid2.appendChild(cell);
    }
  }
};

export { renderBoard };
