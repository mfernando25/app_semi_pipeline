import { COLORS, nextColorIndex } from "./colorLogic.js";

const stage = document.querySelector("#colorStage");
const colorName = document.querySelector("#colorName");
const colorCode = document.querySelector("#colorCode");
const changeButton = document.querySelector("#changeColor");
const changeHint = document.querySelector("#changeHint");
const swatches = document.querySelector("#swatches");

let currentIndex = 0;

function renderColor(index) {
  const color = COLORS[index];
  stage.style.setProperty("--stage", color.hex);
  colorName.textContent = color.name;
  colorCode.textContent = color.hex;

  [...swatches.children].forEach((swatch, swatchIndex) => {
    swatch.classList.toggle("active", swatchIndex === index);
  });

  changeHint.textContent = `Color ${index + 1} de ${COLORS.length}. ¡Sigue explorando!`;
}

changeButton.addEventListener("click", () => {
  currentIndex = nextColorIndex(currentIndex);
  renderColor(currentIndex);
});

renderColor(currentIndex);