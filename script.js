// Affiche automatiquement l'année
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}



//Met en couleur le menue séléctionner
const links = document.querySelectorAll("header a");
const currentPage = window.location.pathname.split("/").pop() || "index.html";

links.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});


