
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

const savedTheme = localStorage.getItem("theme") || "dark";

document.body.setAttribute("data-theme", savedTheme);

if (savedTheme === "light") {
    themeIcon.className = "bx bx-moon";
} else {
    themeIcon.className = "bx bx-sun";
}

// botão de tema //
themeToggle.addEventListener("click", () => {
    const currentTheme = document.body.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.body.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    themeIcon.className = newTheme === "light"
        ? "bx bx-moon"
        : "bx bx-sun";
});



// CELULARES //


const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const menuIcon = document.getElementById("menu-icon");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const aberto = navMenu.classList.contains("active");

    menuIcon.className = aberto
        ? "bx bx-x"
        : "bx bx-menu";

    menuToggle.setAttribute("aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
    );
});

document.querySelectorAll(".nav-list a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuIcon.className = "bx bx-menu";
    });
});



// ANO AUTOMÁTICO //

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
