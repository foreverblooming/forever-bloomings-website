console.log("JS SCRIPTS FILE LOADED");

// PAGE WIP ALERT: NEW FUNCTION

function showAlert() {
  alert("Page coming soon!");
}

// TAB TITLE SCROLL: NEW FUNCTION
/* MarqueeTitle v4.0 | MIT License | git.io/vQZbs */
(function(c, a, m) {
  var title = (c || document.title) + " ";
  setInterval(function() {
    title = title.substring(1) + title.charAt(0);
    document.title = title;
  }, m || 150); /* Scroll Speed (in milleseconds) */
})(
);



// end