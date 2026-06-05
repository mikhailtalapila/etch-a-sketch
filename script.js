let originalInnerDivColor;
let divCount = 5;
function createDiv(size, backgroundColor, borderColor) {
  originalInnerDivColor = backgroundColor;
  const el = document.createElement("div");
  el.style.backgroundColor = backgroundColor;
  el.style.width = `${size}px`;
  el.style.height = `${size}px`;
  el.style.border = `solid ${borderColor} 2px`;
  el.classList.add("innerDiv");
  return el;
}

function createDivs(rows, columns, size, backgroundColor, borderColor) {
  const container = document.querySelector(".container");
  for (let i = 0; i < rows; i++) {
    const row = document.createElement("div");
    for (let j = 0; j < columns; j++) {
      const el = createDiv(size, backgroundColor, borderColor);
      row.appendChild(el);
    }
    container.appendChild(row);
  }
}

function addEventListener() {
  const innerDivs = document.querySelectorAll(".innerDiv");
  innerDivs.forEach((div) => {
    div.addEventListener("mouseenter", function (event) {
      event.target.style.backgroundColor = "";
      event.target.classList.add("hover");
    });
    // div.addEventListener("mouseleave", function (event) {
    //   event.target.classList.remove("hover");
    //   event.target.style.backgroundColor = originalInnerDivColor;
    // });
  });
}

const questionBtn = document.querySelector(".question");
questionBtn.addEventListener("click", function () {
  divCount = prompt("How many squares per side?");
  if (isNaN(divCount) || divCount <= 0 || divCount > 100) {
    alert("Please enter a number between 1 and 100");
  } else {
    createDivs(divCount, divCount, 50, "green", "brown");
    addEventListener();
  }
});
