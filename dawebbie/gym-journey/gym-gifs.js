// gym gif clicker
const gymContent = [
  {
    src: "/gym-journey/75kg-dip.gif",
    caption: "75kg dip (double body weight !1!!)"
  },
  {
    src: "/gym-journey/200kg-deadlift.gif",
    caption: "200kg deadlift - HUGE moment!"
  },
  {
    src: "/gym-journey/100kg-benchpress.gif",
    caption: "100kg bench press >:)"
  },
  {
    src: "/gym-journey/120kg-single-leg-deadlift.gif",
    caption: "120kg single leg deadlift while in my moonboot :)"
  },
  {
    src: "/gym-journey/220kg-zercher-hold.gif",
    caption: "220kg zercher hold. vry shook !1"
  },
  {
    src: "/gym-journey/60kg-zercher-getup.gif",
    caption: "60kg zercher get-up for funziesss :D"
  },
  {
    src: "/gym-journey/140kg-zercher-squat.gif",
    caption: "140kg zercher squat :P"
  }
];

let gymIndex = Math.floor(Math.random() * gymContent.length);

const clickTargets = document.querySelectorAll(".gym-gif-click");

const mainImg = document.getElementById("gym-main");

const caption = document.getElementById("gym-caption");

function updateDisplay() {
  mainImg.src = gymContent[gymIndex].src;
  caption.textContent = gymContent[gymIndex].caption;
}

updateDisplay();

function cycleGif() {
  gymIndex = (gymIndex + 1) % gymContent.length;
  updateDisplay();
}

clickTargets.forEach(el => {
  el.addEventListener("click", cycleGif);
});