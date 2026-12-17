document.addEventListener("DOMContentLoaded", function () {

  const months = document.querySelectorAll(".month");
  const overlay = document.getElementById("overlay");
  const popups = document.querySelectorAll(".month-div");

  months.forEach(month => {
    month.addEventListener("click", () => {
      const id = month.dataset.month;
      const popup = document.getElementById(id);

      overlay.classList.add("active");
      popup.style.display = "flex";  // important: flex not block
    });
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      overlay.classList.remove("active");
      popups.forEach(p => p.style.display = "none");
    }
  });

});