// THE SPOTS OF THE TOUR (Caron Ski Shop): which photo each spot uses, the "doors"
// (rings on the floor) that walk you to another spot, and the product buttons.
// To change the tour, edit this file (and data/products.js for product details).
//
// How to read the numbers:
//   yaw   = left/right angle in degrees. 0 = the middle of the photo,
//           positive = to the right, negative = to the left (-180 to 180).
//   pitch = up/down angle. 0 = straight ahead, negative = lower.
//           Doors sit ON THE FLOOR where you want to walk to (closer = more negative).
//   arriveYaw = which way you face when you arrive at the next spot.
//   menu: false = a standing spot that is not listed in the photo strip at the bottom.
// Tip: open the tour, press "show angle", put the small circle on the floor spot or
// the product, and copy the yaw/pitch it shows into this file.
//
// PHOTOS: media/caron-ski-shop/tour/ holds prepared copies (smaller, logo on the floor).
// Ben's originals stay untouched in media/caron-ski-shop/1-360-photos/.
// Original file for each spot: outside 0029, shop-floor 0022, goggles-2 0024,
// board-corner 0026, board-corner-2 0027, counter 0028 (the rental desk: ski & board rental).
// Not used (Ben didn't like them, 16 Dec): 0020 entrance, 0021, 0023 goggles, 0025 skis.

var P = "media/caron-ski-shop/tour/";

window.TOUR = {
  title: "Viewra",
  subtitle: "Caron Ski Shop · Val Thorens",
  firstRoom: "outside",

  rooms: {
    outside: {
      name: "Shop front", photo: P + "outside.jpg", startYaw: 88, node: [661, 508],
      doors: [
        { to: "shop-floor", label: "Shop floor", yaw: 81, pitch: -41, arriveYaw: 81 }
      ],
      products: []
    },

    "shop-floor": {
      name: "Shop floor", photo: P + "shop-floor.jpg", startYaw: -40, node: [653, 250],
      doors: [
        { to: "outside", label: "Shop front", yaw: 91, pitch: -28, arriveYaw: 91 },
        { to: "board-corner", label: "Snowboard corner", yaw: 161, pitch: -28, arriveYaw: 161 },
        { to: "goggles-2", label: "Goggle wall", yaw: 35, pitch: -35, arriveYaw: 35 },
        { to: "counter", label: "Rental desk", yaw: -8, pitch: -41, arriveYaw: -8 }
      ],
      products: []
    },

    "goggles-2": {
      name: "Goggle wall", photo: P + "goggles-2.jpg", startYaw: 10, menu: false, node: [959, 460],
      doors: [
        { to: "shop-floor", label: "Shop floor", yaw: -151, pitch: -30, arriveYaw: -151 },
        { to: "counter", label: "Rental desk", yaw: -91, pitch: -48, arriveYaw: -91 }
      ],
      products: [
        { id: "goggles", yaw: 5, pitch: -12 },
        { id: "helmets", yaw: 25, pitch: 22 }
      ]
    },

    "board-corner": {
      name: "Snowboard corner", photo: P + "board-corner.jpg", startYaw: 51, node: [378, 398],
      doors: [
        { to: "board-corner-2", label: "Board rack", yaw: -40, pitch: -57, arriveYaw: -125 },
        { to: "counter", label: "Rental desk", yaw: 146, pitch: -20, arriveYaw: 135 },
        { to: "shop-floor", label: "Shop floor", yaw: 130, pitch: -30, arriveYaw: 130 }
      ],
      products: [
        { id: "faction", yaw: 10, pitch: -5 },
        { id: "katana", yaw: 61, pitch: 5 },
        { id: "boots", yaw: 77, pitch: 28 }
      ]
    },

    "board-corner-2": {
      name: "Board rack", photo: P + "board-corner-2.jpg", startYaw: 140, node: [167, 398],
      doors: [
        { to: "board-corner", label: "Back", yaw: 55, pitch: -38, arriveYaw: 150 }
      ],
      products: [
        { id: "board", yaw: 150, pitch: -20 },
        { id: "faction", yaw: -103, pitch: -8 }
      ]
    },

    counter: {
      name: "Rental desk", photo: P + "counter.jpg", startYaw: -113, node: [936, 205],
      doors: [
        { to: "board-corner", label: "Snowboard corner", yaw: 131, pitch: -19, arriveYaw: 131 },
        { to: "shop-floor", label: "Shop floor", yaw: 149, pitch: -36, arriveYaw: 149 },
        { to: "goggles-2", label: "Goggle wall", yaw: 47, pitch: -38, arriveYaw: 47 }
      ],
      products: [
        { id: "rental", yaw: -114, pitch: -8 }
      ]
    }
  }
};
