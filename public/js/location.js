function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        document.getElementById("latitude").textContent =
          position.coords.latitude.toFixed(6);
        document.getElementById("longitude").textContent =
          position.coords.longitude.toFixed(6);
      },
      (error) => {
        document.getElementById("latitude").textContent = "無法取得";
        document.getElementById("longitude").textContent = "無法取得";
      }
    );
  } else {
    document.getElementById("latitude").textContent = "不支援";
    document.getElementById("longitude").textContent = "不支援";
  }
}

function setActiveNav() {
  const path = window.location.pathname;
  const links = document.querySelectorAll("nav a");

  links.forEach((link) => {
    const href = link.getAttribute("href");
    if (path === href || (path === "/" && href === "/")) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  getLocation();
  setActiveNav();
});
