const colors = [
  { name: "Blue", value: "#b9d8f5" },
  { name: "Green", value: "#bde5c8" },
  { name: "Yellow", value: "#fff0a8" },
  { name: "Coral", value: "#ffc4b8" },
];

const display = document.querySelector("#color-display");
const colorName = document.querySelector("#color-name");
const nextColorButton = document.querySelector("#next-color");
let currentColorIndex = 0;

nextColorButton.addEventListener("click", function () {
  currentColorIndex = (currentColorIndex + 1) % colors.length;
  const color = colors[currentColorIndex];

  display.style.backgroundColor = color.value;
  colorName.textContent = color.name;
});
