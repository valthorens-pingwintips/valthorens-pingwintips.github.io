// FLOOR NAVIGATION: how you walk through the tour.
//  - Each "door" from data/rooms.js is a white ring lying on the floor (like a mark on the carpet).
//  - Click a ring to walk there, or just click in the general direction you want to go:
//    the tour picks the ring closest to that direction.
//  - With a mouse, a soft ring follows the pointer on the floor and the ring it would take you to lights up.
(function () {
  var DEG = Math.PI / 180;
  var MAX_ANGLE = 40;  // a click counts as "towards a ring" if it is within this many degrees of it
  var viewer, cursor, walking = false, down = null;

  // Small screens (a phone, or the tour inside a small box on a website) get smaller rings,
  // so they keep the same size compared to the picture. 1000px wide or more = full size.
  function screenScale() {
    var w = (document.getElementById("tour") || document.body).clientWidth || 1000;
    return Math.min(1, Math.max(0.45, w / 1000));
  }

  // How a ring looks from where you stand: near your feet = big and round, far away = small and flat.
  function ringSize(pitch) {
    var d = Math.min(80, Math.max(6, -pitch));
    var w = 74 * screenScale() * Math.min(1.7, Math.max(0.55, Math.tan(d * DEG) / Math.tan(25 * DEG)));
    return { w: w, h: w * Math.sin(d * DEG) };
  }

  // Draw one floor ring (Pannellum calls this for every door hotspot).
  function drawRing(div, door) {
    var s = ringSize(door.pitch);
    div.classList.add("floor-ring");
    div.style.width = s.w + "px";
    div.style.height = s.h + "px";
    div.setAttribute("role", "button");
    div.setAttribute("tabindex", "0");
    div.setAttribute("aria-label", "Go to " + door.label);
    div.setAttribute("data-to", door.to);
    var tag = document.createElement("span");
    tag.textContent = door.label;
    div.appendChild(tag);
    div.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); walk(door); }
    });
  }

  // "Walk" to a door: turn smoothly to face it (no zoom), then blend softly into the next room.
  function walk(door) {
    if (walking) return;
    walking = true;
    hideCursor();
    var hfov = viewer.getHfov();
    var turn = Math.abs(((door.yaw - viewer.getYaw() + 540) % 360) - 180);
    var go = function () { viewer.loadScene(door.to, viewer.getPitch(), door.arriveYaw, hfov); };
    if (turn < 15) return go(); // already facing it
    viewer.lookAt(viewer.getPitch(), door.yaw, hfov, Math.min(600, 250 + turn * 3), go);
  }

  // The door closest to a direction (yaw), or null if none is close enough.
  function doorTowards(yaw) {
    var room = window.TOUR.rooms[viewer.getScene()];
    var best = null, bestDiff = MAX_ANGLE;
    (room ? room.doors : []).forEach(function (d) {
      var diff = Math.abs(((d.yaw - yaw + 540) % 360) - 180);
      if (diff < bestDiff) { best = d; bestDiff = diff; }
    });
    return best;
  }

  // Clicks on buttons, rings, products or the map are handled elsewhere.
  function onPanorama(e) {
    return !e.target.closest(".pnlm-hotspot-base, .pnlm-controls-container") && !document.querySelector(".pp-backdrop");
  }

  // A short click (not a drag to look around) walks towards that direction.
  function onUp(e) {
    if (!down || walking || !onPanorama(e) || window.TourEditor) return; // edit mode: clicks place things
    var moved = Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y);
    var quick = Date.now() - down.t < 600;
    down = null;
    if (moved > 6 || !quick) return;
    var c = viewer.mouseEventToCoords(e); // [pitch, yaw]
    if (c[0] > 10) return; // clicks on the ceiling do nothing
    var door = doorTowards(c[1]);
    if (door) walk(door);
  }

  // The soft ring that follows the mouse on the floor.
  function onMove(e) {
    if (e.pointerType !== "mouse" || e.buttons || walking || !onPanorama(e)) return hideCursor();
    var c = viewer.mouseEventToCoords(e);
    if (c[0] > -8) return hideCursor(); // only on the floor
    var s = ringSize(c[0]);
    cursor.style.cssText = "display:block;left:" + e.clientX + "px;top:" + e.clientY + "px;width:" +
      s.w * 0.8 + "px;height:" + s.h * 0.8 + "px";
    aim(doorTowards(c[1]));
  }

  // Light up the ring a click would take you to.
  function aim(door) {
    document.querySelectorAll(".floor-ring").forEach(function (r) {
      r.classList.toggle("aim", !!door && r.getAttribute("data-to") === door.to);
    });
  }

  function hideCursor() {
    if (cursor) cursor.style.display = "none";
    aim(null);
  }

  function start(v) {
    viewer = v;
    cursor = document.createElement("div");
    cursor.id = "floor-cursor";
    document.body.appendChild(cursor);
    var box = document.getElementById("tour");
    box.addEventListener("pointerdown", function (e) { down = { x: e.clientX, y: e.clientY, t: Date.now() }; });
    box.addEventListener("pointerup", onUp);
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", hideCursor);
    viewer.on("scenechange", function () { walking = false; });
  }

  window.FloorNav = { drawRing: drawRing, walk: walk, start: start };
})();
