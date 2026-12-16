// THE SMALL SHOP MAP (top left of the tour). A simple drawing, NOT to scale.
// Units are "map points": the whole map is 200 wide and 108 tall, (0,0) = top left.
//
// areas = the parts of the shop drawn on the map: a rectangle [x, y, width, height] and a name.
//         spots = the tour spots inside this area; the first one opens when you click it.
//         size = smaller text for small areas (optional).
// spots = where each standing spot (in data/rooms.js) sits on the map: [x, y].
// NOTE: when the cards on the edit Board have positions, the map is drawn from the Board instead
// (components/map-from-board.js). This file is only the backup map for spots with no Board position.
// To fix the map: move the cards on the Board and press Save.

window.FLOORPLAN = {
  width: 200,
  height: 108,

  areas: [
    { name: "Outside",           rect: [130, 0, 70, 20],   spots: ["outside"], size: 6 },
    { name: "Rental desk",       rect: [70, 0, 58, 34],    spots: ["counter"], size: 7 },
    { name: "Shop floor",        rect: [70, 36, 60, 40],   spots: ["shop-floor"], size: 6.5 },
    { name: "Goggles & helmets", rect: [132, 22, 68, 54],  spots: ["goggles-2"], size: 6.5 },
    { name: "Snowboard corner",  rect: [0, 30, 68, 78],    spots: ["board-corner", "board-corner-2"], size: 6.5 }
  ],

  spots: {
    outside:          [165, 10],
    counter:          [99, 17],
    "shop-floor":     [100, 56],
    "goggles-2":      [165, 50],
    "board-corner":   [34, 85],
    "board-corner-2": [34, 52]
  }
};
