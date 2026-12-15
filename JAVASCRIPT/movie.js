const themeButton = document.getElementById("themes");
const root = document.documentElement;

if (localStorage.getItem("theme") === "light") {
    root.setAttribute("data-theme", "light");
    if (themeButton) themeButton.textContent = "☀️";
} else {
    if (themeButton) themeButton.textContent = "🌙";
}

themeButton?.addEventListener("click", function () {
    const estClair = root.getAttribute("data-theme") === "light";

    if (estClair) {
        root.removeAttribute("data-theme");
        themeButton.textContent = "🌙";
        localStorage.setItem("theme", "dark");
    } else {
        root.setAttribute("data-theme", "light");
        themeButton.textContent = "☀️";
        localStorage.setItem("theme", "light");
    }
});
