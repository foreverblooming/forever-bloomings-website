const popup = document.getElementById("popup");
const leftImg = document.getElementById("leftImg");
const midImg = document.getElementById("midImg");
const rightImg = document.getElementById("rightImg");
const trigger = document.getElementById("trigger");

/* Image sets */

/*archive cozy
const cozySet = {
  left: "/",
  mid: "/",
  right: "/",
};

*/

const plantsSet = {
  left: "/index/noita-pop-ups/noitaforeverblooming_left_52x130.png",
  mid: "/index/noita-pop-ups/noitaforeverblooming_middle_724x130.png",
  right: "/index/noita-pop-ups/noitaforeverblooming_right_52x130.png",
};

/* Show popup function */
function showPopup(set) {
  // Reset state
  popup.classList.remove("hidden", "fade-out");
  popup.style.opacity = "1";

  leftImg.className = "side left";
  midImg.className = "middle";
  rightImg.className = "side right";

  // Set images
  leftImg.src = set.left;
  midImg.src = set.mid;
  rightImg.src = set.right;

  // Wait one frame so styles apply before animating
  requestAnimationFrame(() => {
    midImg.classList.add("expand-middle");
    leftImg.classList.add("slide-left");
    rightImg.classList.add("slide-right");
  });

  // Hold for 3s, then fade
  setTimeout(() => {
    popup.classList.add("fade-out");
  }, 3000);

  // Fully hide after fade
  setTimeout(() => {
    popup.classList.add("hidden");
  }, 5000);
}

/* On load */
window.addEventListener("load", () => {
  showPopup(plantsSet);
});

/* On click arvive
trigger.addEventListener("click", () => {
  showPopup(cozySet);
});

*/