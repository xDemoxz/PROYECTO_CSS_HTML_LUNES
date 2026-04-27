const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navmenu");

menuBtn.addEventListener("click", () => {
  navmenu.classList.toggle("active");
});

const links = navMenu.querySelectorAll("a");

links.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});