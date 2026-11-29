const menuBtn = document.getElementById("menuBtn");
const menu = document.querySelector("nav ul");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("show");
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("show");
    });
});