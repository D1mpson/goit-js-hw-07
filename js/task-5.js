function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const changeColor = document.querySelector('.color');
const setFocusBtn = document.querySelector('.change-color');

setFocusBtn.addEventListener("click", () => {
  const color = getRandomHexColor();

  changeColor.textContent = color;

  document.body.style.backgroundColor = color;
  changeColor.textContent = color;
});