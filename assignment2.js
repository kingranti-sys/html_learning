const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector("ul")

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active")
});