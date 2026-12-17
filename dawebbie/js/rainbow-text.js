/****************************
BASED OFF OF:
*    Rainbow Text Effect    *
*(c)2003-13 mf2fm web-design*
*  http://www.mf2fm.com/rv  *
* DON'T EDIT BELOW THIS BOX *
****************************/

var speed = 200; 
var glow = 5; 
var raincol = ["#e6b800", "#ffb366", "#ff9933", "#ffcc00"];
var alink = "";

window.addEventListener("DOMContentLoaded", function () {

  document.querySelectorAll(".rainbow").forEach(function (element) {

    var text = element.textContent;
    element.textContent = "";

    // Wrap each letter in a span
    for (let i = 0; i < text.length; i++) {
      let span = document.createElement("span");
      span.textContent = text[i];
      span.dataset.index = i;

      if (alink) {
        span.style.cursor = "pointer";
        span.onclick = function () {
          window.location.href = alink;
        };
      }

      element.appendChild(span);
    }

    let counter = 0;

    setInterval(function () {
      let spans = element.querySelectorAll("span");

      spans.forEach(function (span, i) {
        let color = raincol[(i + counter) % raincol.length];
        span.style.color = color;
        if (glow) {
          span.style.textShadow = color + " 0 0 " + glow + "px";
        }
      });

      counter++;
    }, speed);

  });

});