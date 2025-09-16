// Load header and footer dynamically
document.addEventListener("DOMContentLoaded", () => {
  loadInclude("header.html", "header-include");
  loadInclude("footer.html", "footer-include");
});

function loadInclude(file, elementId) {
  fetch(file)
    .then(response => response.text())
    .then(data => {
      document.getElementById(elementId).innerHTML = data;
    })
    .catch(err => console.error("Error loading include:", err));
}
