/* Marsmoon Ruffle player bootstrap.
   Ruffle is loaded site-wide from the official Ruffle CDN in the page head.
   Add a SWF to the catalogue and point its path at this player with ?movie=... */
(function () {
  "use strict";
  var status = document.getElementById("player-status");
  var target = document.getElementById("player");

  if (!window.RufflePlayer || !window.RufflePlayer.newest) {
    status.textContent = "Ruffle could not load. Check your connection and reload.";
    return;
  }

  var ruffle = window.RufflePlayer.newest();
  var player = ruffle.createPlayer();
  player.style.width = "100%";
  player.style.height = "100%";
  target.replaceChildren(player);

  var movie = new URLSearchParams(location.search).get("movie");
  if (!movie) {
    status.textContent = "Ruffle is ready. Add a local SWF using ?movie=path/to/file.swf";
    return;
  }

  status.textContent = "Loading Flash content…";
  player.ruffle().load(movie).then(function () {
    status.textContent = "FLASH CONTENT LOADED";
  }).catch(function (error) {
    status.textContent = "Could not load SWF: " + error.message;
  });
})();
