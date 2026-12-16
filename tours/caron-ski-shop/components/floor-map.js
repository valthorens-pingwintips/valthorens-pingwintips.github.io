// THE SMALL HOUSE MAP: draws data/floorplan.js as a little plan in the top left corner,
// marks "you are here" with a copper dot, and lets you click a room to jump there.
// It only reads data/floorplan.js; it never changes it.
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var viewer, svg, dot;

  function make(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(e);
    return e;
  }

  // One room on the map: a rectangle with its name in the middle.
  function drawArea(a) {
    var r = a.rect;
    var g = make("g", { class: "fm-area", "data-spots": a.spots.join(" "), tabindex: "0", role: "button",
      "aria-label": (a.name || "Hallway") }, svg);
    make("rect", { x: r[0], y: r[1], width: r[2], height: r[3] }, g);
    if (a.name) {
      // The name sits near the top of the room, so the dots in the middle stay clear.
      var t = make("text", { x: r[0] + r[2] / 2, y: r[1] + Math.min(11, r[3] / 2 + 2.5), "font-size": a.size || 8.5 }, g);
      t.textContent = a.name;
    }
    function go() { if (a.spots.indexOf(viewer.getScene()) < 0) viewer.loadScene(a.spots[0]); }
    g.addEventListener("click", go);
    g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  }

  // Small grey dots for every standing spot, so you can see where photos were taken.
  function drawSpots() {
    var spots = window.FLOORPLAN.spots;
    Object.keys(spots).forEach(function (id) {
      make("circle", { class: "fm-spot", cx: spots[id][0], cy: spots[id][1], r: 2.4 }, svg);
    });
    dot = make("circle", { class: "fm-here", r: 5 }, svg);
  }

  // Move the copper "you are here" dot and highlight the room you are in.
  function update() {
    var id = viewer.getScene();
    var p = window.FLOORPLAN.spots[id];
    if (p) { dot.setAttribute("cx", p[0]); dot.setAttribute("cy", p[1]); }
    svg.querySelectorAll(".fm-area").forEach(function (g) {
      g.classList.toggle("on", g.getAttribute("data-spots").split(" ").indexOf(id) >= 0);
    });
  }

  function start(v) {
    viewer = v;
    var F = window.FLOORPLAN;
    var box = document.getElementById("floor-map");
    svg = make("svg", { viewBox: "-2 -2 " + (F.width + 4) + " " + (F.height + 4), "aria-label": "House map" });
    box.insertBefore(svg, box.firstChild);
    F.areas.forEach(drawArea);
    drawSpots();

    // The "Map" button opens and closes the map (closed at first on phones, to keep the view clear).
    var btn = document.getElementById("map-btn");
    if (window.innerWidth < 600) box.hidden = true;
    btn.setAttribute("aria-expanded", String(!box.hidden));
    btn.onclick = function () {
      box.hidden = !box.hidden;
      btn.setAttribute("aria-expanded", String(!box.hidden));
    };

    viewer.on("scenechange", update);
    update();
  }

  window.FloorMap = { start: start };
})();
