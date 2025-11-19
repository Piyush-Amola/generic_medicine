document.addEventListener("DOMContentLoaded", function () {
  //header
  fetch("../component/header.html")
    .then((res) => res.text())
    .then((data) => {
      document.getElementById("header").innerHTML = data;

      const menuIcon = document.getElementById("menuIcon");
      const mobileNav = document.querySelector(".mobile-nav");

      if (menuIcon && mobileNav) {
        menuIcon.addEventListener("click", () => {
          mobileNav.classList.toggle("active");
        });
      }
    })
    .catch((err) => console.error("Error loading header:", err));

  // footer
  fetch("../component/footer.html")
    .then((res) => res.text())
    .then((data) => {
      document.getElementById("footer").innerHTML = data;
    })
    .catch((err) => console.error("Error loading footer:", err));
});
