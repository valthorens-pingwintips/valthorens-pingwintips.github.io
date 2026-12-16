// MAP FROM THE EDIT BOARD: builds the small shop map from where Ben put the cards on the Board.
// Each card on the Board has a position (node: [x, y] in data/rooms.js).
// This file shrinks those positions into the little map (200 x 108 map points):
// one box with the spot's name per standing spot, and a dot in its middle.
// If no spot has a position yet, it does nothing and data/floorplan.js is used as before.
// It runs before floor-map.js draws, and only replaces window.FLOORPLAN in the browser;
// no file is changed.
(function () {
  var rooms = window.TOUR && window.TOUR.rooms;
  if (!rooms) return;
  var ids = Object.keys(rooms).filter(function (id) { return rooms[id].node; });
  if (!ids.length) return;

  var W = 200, H = 108;             // size of the map
  var BOX_W = 38, BOX_H = 24;       // size of each spot's box on the map
  var CARD_W = 180, CARD_H = 158;   // size of a card on the Board (same as edit-board.js)

  // The middle of each card on the Board.
  var mid = {};
  ids.forEach(function (id) {
    var n = rooms[id].node;
    mid[id] = [n[0] + CARD_W / 2, n[1] + CARD_H / 2];
  });

  // How big the layout is on the Board.
  var xs = ids.map(function (id) { return mid[id][0]; });
  var ys = ids.map(function (id) { return mid[id][1]; });
  var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs);
  var minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);

  // One zoom for both directions, so the shape stays the same as on the Board.
  var roomX = W - BOX_W - 2, roomY = H - BOX_H - 2;
  var scale = Math.min(roomX / Math.max(1, maxX - minX), roomY / Math.max(1, maxY - minY));
  // Put the drawing in the middle of the map.
  var offX = (W - (maxX - minX) * scale) / 2, offY = (H - (maxY - minY) * scale) / 2;

  var spots = {}, areas = [];
  ids.forEach(function (id) {
    var x = Math.round(offX + (mid[id][0] - minX) * scale);
    var y = Math.round(offY + (mid[id][1] - minY) * scale);
    spots[id] = [x, y + 4];          // the dot sits a little under the name
    var name = rooms[id].name || id;
    areas.push({
      name: name,
      rect: [x - BOX_W / 2, y - BOX_H / 2, BOX_W, BOX_H],
      spots: [id],
      size: name.length > 12 ? 4.6 : 6  // smaller text for long names
    });
  });

  window.FLOORPLAN = { width: W, height: H, areas: areas, spots: spots };
})();
