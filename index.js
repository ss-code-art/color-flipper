const colors = {
      cyan: "#38fedc",
      blue: "#132ed1",
      red: "#c51111",
      brown: "#71491e",
      orange: "#ef7d0d",
      yellow: "#f5f557",
      banana: "#fffdbe",
      pink: "#ed54ba",
      purple: "#6b2fbb",
      green: "#117f2d",
      lime: "#50ef39",
      white: "#d6e0f0",
      coral: "#ec7678",
      rose: "#ecc0d3",
      maroon: "#6c2b3c",
      tan: "#928776",
      grey: "#708496",
      black: "#000000"
    };

    for (let color in colors) {
      document.getElementById(color).addEventListener("click", function () {
        document.body.style.backgroundColor = colors[color];
      });
    }

    const navToggle = document.getElementById("navToggle");
    const navbar = document.getElementById("navbar");

    navToggle.addEventListener("click", () => {
      navbar.classList.toggle("show");
    });