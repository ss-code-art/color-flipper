const crewmate = document.getElementById("crewmate");
const navToggle = document.getElementById("navToggle");
const navbar = document.getElementById("navbar");
const colorButtons = document.querySelectorAll(".color-btn");

const setColor = (colorButton) => {
  const color = colorButton.dataset.color;
  crewmate.style.background = color;
  document.body.style.background = `radial-gradient(circle at top, ${color}22 0%, #09111f 38%, #02040f 72%, #000 100%)`;

  colorButtons.forEach((btn) => btn.classList.remove("active"));
  colorButton.classList.add("active");
};

colorButtons.forEach((button) => {
  button.addEventListener("click", () => setColor(button));
});

navToggle.addEventListener("click", () => {
  navbar.classList.toggle("show");
});

if (colorButtons.length > 0) {
  setColor(colorButtons[0]);
}
