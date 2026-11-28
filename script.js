const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll(".song-grid button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".song-grid button").forEach((item) => {
      item.classList.remove("playing");
    });
    button.classList.add("playing");
  });
});
