function createDiv() {
  const el = document.createElement("div");
  el.style.backgroundColor = "blue";
  el.style.width = "100px";
  el.style.height = "100px";
  el.style.border = "solid red 2px";
  return el;
}

const container = document.querySelector(".container");

for (let i = 0; i < 4; i++) {
  const el = createDiv();
  container.appendChild(el);
}
console.log(container);
