// Starts the tour: turns data/rooms.js into a Pannellum 360 viewer,
// draws the product buttons and the "show angle" helper, and starts the other pieces:
// room strip, guided tour, welcome screen, map and floor rings (each in its own file).
// The doors (rings on the floor) and walking come from components/floor-navigation.js.
// (Based on tours/practice-apartment-test/tour-start.js, plus product buttons.)
(function () {
  var T = window.TOUR;
  var viewer;

  // A product button: a copper circle with a "+" and the product name next to it.
  function drawProduct(div, id) {
    var p = window.PRODUCTS[id] || { label: id };
    div.classList.add("product");
    div.setAttribute("role", "button");
    div.setAttribute("tabindex", "0");
    div.setAttribute("aria-label", p.label + ": details");
    var tag = document.createElement("span");
    tag.textContent = p.label;
    div.appendChild(tag);
    div.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ProductPopup.open(id); }
    });
  }

  // Doors and product buttons of one room, in the format Pannellum expects.
  // In edit mode (edit.html) a click picks the ring/product instead of walking or opening it.
  function buildHotspots(room) {
    var editing = window.TourEditor;
    function extra(kind, i) { return editing && editing.isPicked(kind, i) ? " picked" : ""; }
    // Doors are rings on the floor (see components/floor-navigation.js).
    var doors = room.doors.map(function (d, i) {
      return {
        id: "door-" + i, type: "info", yaw: d.yaw, pitch: d.pitch,
        cssClass: "door-spot" + extra("door", i),
        createTooltipFunc: FloorNav.drawRing, createTooltipArgs: d,
        clickHandlerFunc: function () { editing ? editing.pick("door", i) : FloorNav.walk(d); }
      };
    });
    var products = (room.products || []).map(function (p, i) {
      return {
        id: "product-" + i, type: "info", yaw: p.yaw, pitch: p.pitch,
        cssClass: "product-spot" + extra("product", i),
        createTooltipFunc: drawProduct, createTooltipArgs: p.id,
        clickHandlerFunc: function () { editing ? editing.pick("product", i) : ProductPopup.open(p.id); }
      };
    });
    return doors.concat(products);
  }

  function buildScenes() {
    var scenes = {};
    Object.keys(T.rooms).forEach(function (id) {
      var room = T.rooms[id];
      scenes[id] = {
        title: room.name,
        type: "equirectangular",
        panorama: room.photo,
        yaw: room.startYaw || 0,
        hfov: 105,
        hotSpots: buildHotspots(room)
      };
    });
    return scenes;
  }

  // Helper for placing doors and products: shows where you are looking right now.
  function startAngleHelper() {
    var box = document.getElementById("angle");
    var btn = document.getElementById("angle-btn");
    if (!box || !btn) return; // the client version has no helper
    btn.onclick = function () {
      box.hidden = !box.hidden;
    };
    setInterval(function () {
      if (box.hidden) return;
      box.textContent = "room: " + viewer.getScene() +
        "   yaw: " + Math.round(viewer.getYaw()) +
        "   pitch: " + Math.round(viewer.getPitch());
    }, 200);
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("tour-subtitle").textContent = T.subtitle;

    viewer = pannellum.viewer("tour", {
      default: { firstScene: T.firstRoom, autoLoad: true, sceneFadeDuration: 1100 },
      showControls: true,
      compass: false,
      scenes: buildScenes()
    });

    RoomReel.start(viewer);
    GuidedTour.start(viewer);
    IntroScreen.start(viewer);
    startAngleHelper();
    FloorMap.start(viewer);
    FloorNav.start(viewer);
    window.viewer = viewer; // handy for testing in the browser console
    window.TourStart = { hotspots: function (id) { return buildHotspots(T.rooms[id]); } };
    if (window.TourEditor) window.TourEditor.start(viewer);
  });
})();
