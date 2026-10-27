/* Promo video on the landing page.
   Browsers only autoplay muted video, so it starts silent and loops; the button turns the music on.
   Visitors whose system asks for reduced motion get the poster and normal controls instead of autoplay. */
(function () {
  var video = document.getElementById("promo-video");
  var button = document.getElementById("promo-sound");
  if (!video || !button) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce) {
    video.controls = true;
    button.hidden = true;
  } else {
    video.autoplay = true;
    var p = video.play();
    if (p && p.catch) p.catch(function () { video.controls = true; });   // autoplay blocked: offer controls
  }

  button.addEventListener("click", function () {
    video.muted = !video.muted;
    if (!video.muted && video.paused) video.play();
    button.textContent = video.muted ? "Sound on" : "Sound off";
    button.setAttribute("aria-pressed", String(!video.muted));
  });
})();
