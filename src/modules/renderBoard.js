const renderBoard = () => {
  const body = document.querySelector("body");
  const c1 = document.createElement("div");
  c1.id = "container1";
  const c2 = document.createElement("div");
  c2.id = "container2";

  body.appendChild(c1)
  body.appendChild(c2)

  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.id = String.fromCharCode("a".charCodeAt(0) + i) + (j + 1);
      c1.appendChild(cell);
    }
  }

    for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.id = String.fromCharCode("a".charCodeAt(0) + i) + (j + 1);
      c2.appendChild(cell);
    }
  }
};

export { renderBoard };
