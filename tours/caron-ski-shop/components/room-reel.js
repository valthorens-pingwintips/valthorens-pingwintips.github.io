// THE ROOM STRIP at the bottom: a small photo card for every room (rooms with menu: false are left out).
// Click a card to jump to that room. The room you are in is marked in copper.
// Card photos are "thumb-<room>.jpg" next to each room photo (made by tours/tools/make-thumbnail.py).
(function () {
  var viewer, strip;

  function thumbOf(photo) {
    return photo.replace(/([^/]+)$/, "thumb-$1");
  }

  function draw() {
    var rooms = window.TOUR.rooms;
    var current = viewer.getScene();
    strip.innerHTML = "";
    Object.keys(rooms).forEach(function (id) {
      if (rooms[id].menu === false) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "reel-card" + (id === current ? " on" : "");
      var img = document.createElement("img");
      img.src = thumbOf(rooms[id].photo);
      img.alt = "";
      img.loading = "lazy";
      var name = document.createElement("span");
      name.textContent = rooms[id].name;
      b.appendChild(img);
      b.appendChild(name);
      b.onclick = function () { if (viewer.getScene() !== id) viewer.loadScene(id); };
      strip.appendChild(b);
      if (id === current) strip.scrollLeft = b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2;
    });
  }

  function start(v) {
    viewer = v;
    strip = document.getElementById("room-menu");
    viewer.on("scenechange", draw);
    draw();
  }

  window.RoomReel = { start: start, draw: function () { if (viewer) draw(); } };
})();
