// THE GUIDED TOUR (the ▶ button): the tour walks by itself from room to room,
// turning slowly in each one. Good for a screen in a hotel lobby, or for recording a video.
// It stops as soon as the visitor touches, clicks, or presses a key.
(function () {
  var STAY = 9000;   // how long to stay in each room (milliseconds)
  var SPEED = -5;    // how fast to turn (degrees per second; minus = to the right)
  var viewer, btn, timer, playing = false;

  function roomList() {
    var rooms = window.TOUR.rooms;
    return Object.keys(rooms).filter(function (id) { return rooms[id].menu !== false; });
  }

  function nextRoom() {
    var list = roomList();
    var i = list.indexOf(viewer.getScene());
    viewer.loadScene(list[(i + 1) % list.length]);
  }

  // Called every time a room has finished loading.
  function stayHere() {
    if (!playing) return;
    clearTimeout(timer);
    viewer.startAutoRotate(SPEED);
    timer = setTimeout(nextRoom, STAY);
  }

  function setButton() {
    btn.classList.toggle("on", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.lastChild.textContent = playing ? "Pause" : "Guided tour";
  }

  function play() {
    playing = true;
    setButton();
    if (roomList().indexOf(viewer.getScene()) < 0) nextRoom();
    else stayHere();
  }

  function stop() {
    if (!playing) return;
    playing = false;
    clearTimeout(timer);
    viewer.stopAutoRotate();
    setButton();
  }

  function start(v) {
    viewer = v;
    btn = document.getElementById("guided-btn");
    btn.onclick = function (e) { e.stopPropagation(); if (playing) stop(); else play(); };
    viewer.on("load", stayHere);
    // Any touch, click or key from the visitor takes back control.
    document.addEventListener("pointerdown", function (e) { if (!btn.contains(e.target)) stop(); }, true);
    document.addEventListener("keydown", stop, true);
    setButton();
  }

  window.GuidedTour = { start: start, play: play, stop: stop };
})();
