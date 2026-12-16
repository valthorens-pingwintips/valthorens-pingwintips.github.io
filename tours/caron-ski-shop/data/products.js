// THE PRODUCTS: what the product window shows when you press a product button.
// Each product here is placed in a spot in data/rooms.js (by its id: "goggles", "katana"...).
//
// Fields:
//   label      = short text on the button inside the tour
//   category   = small word above the name
//   name       = big title in the window
//   images     = one or more photos (the first is the big one; the rest become small thumbnails)
//   highlights = 2 to 4 short selling points
//   specs      = a table of details: [ "what", "value" ]
//
// Where the details come from: Ben's product photos (Fujifilm, 16 Dec 2026), the shop
// labels he photographed on his phone (IMG_9956-9960) and the makers' websites
// (Rome, Nitro). The Caron board is a Nitro Team Pro with the shop's graphic (Ben, 16 Dec 2026).
// No prices on the shop products on purpose. Only the rental desk shows the rental prices
// and the Pingwin deal (Ben asked for this, 16 Dec 2026).

var IMG = "media/caron-ski-shop/tour/";

window.PRODUCTS = {
  board: {
    label: "Nitro Team Pro · Caron edition",
    category: "Snowboard · Caron Ski Shop edition",
    name: "Nitro Team Pro",
    images: [IMG + "product-board-2.jpg"],
    highlights: [
      "Nitro's pro all-mountain and park board, with the Caron Ski Shop graphic",
      "Camber with a thinner core between the feet: lots of pop and control",
      "Directional twin: rides switch in the park and floats in powder",
      "Light Powerlite wood core with carbon stringers"
    ],
    specs: [
      ["Brand", "Nitro"],
      ["Model", "Team Pro"],
      ["Edition", "Caron Ski Shop graphic"],
      ["Profile", "True Camber"],
      ["Shape", "Directional twin"],
      ["Flex", "8 / 10 (stiff)"],
      ["Core", "Powerlite (poplar)"],
      ["Base", "Sintered"],
      ["Sizes", "146 to 162 cm"]
    ]
  },

  katana: {
    label: "Rome Katana bindings",
    category: "Snowboard bindings",
    name: "Rome Katana",
    images: [IMG + "product-katana-1.jpg", IMG + "product-katana-3.jpg",
             IMG + "product-katana-4.jpg"],
    highlights: [
      "All-mountain binding with a surfy, playful feel",
      "Light and very responsive",
      "Highback turns and tilts to match how you stand",
      "Ankle strap position can be adjusted many ways"
    ],
    specs: [
      ["Brand", "Rome Snowboards"],
      ["Model", "Katana"],
      ["Riding style", "All-mountain"],
      ["Platform", "AsymWrap"],
      ["Straps", "AuxTech"],
      ["Buckles", "Forged aluminium"]
    ]
  },

  boots: {
    label: "Nitro Team Pro MK boots",
    category: "Snowboard boots",
    name: "Nitro Team Pro MK TLS",
    images: [IMG + "product-boots-2.jpg", IMG + "product-boots-3.jpg"],
    highlights: [
      "Pro model made with freestyle star Marcus Kleveland",
      "TLS quick lacing: two zones, tightened in seconds",
      "Cloud 9 heat-moldable liner for a custom fit",
      "Vibram outsole for grip off the board"
    ],
    specs: [
      ["Brand", "Nitro"],
      ["Model", "Team Pro MK TLS (men's)"],
      ["Fit", "Holy Fit"],
      ["Lacing", "TLS dual-zone + inner lacing"],
      ["Liner", "Cloud 9 Thermacell, heat moldable"],
      ["Outsole", "Vibram"],
      ["Also on the shelf", "K2 Maysis (dual BOA)"]
    ]
  },

  faction: {
    label: "Faction Prodigy 2",
    category: "Skis · all-mountain twin tip",
    name: "Faction Prodigy 2 Capsule",
    images: [IMG + "product-faction-2.jpg"],
    highlights: [
      "Freeride World Tour (FWT) capsule edition",
      "All-mountain twin tip: carves on piste, plays in the park",
      "Extra-strong 2.5 mm edges and a poplar wood core",
      "Plus a full wall of Faction models for every style"
    ],
    specs: [
      ["Brand", "Faction"],
      ["Model", "Prodigy 2 Capsule"],
      ["Type", "All-mountain twin tip"],
      ["Width", "127 – 98 – 119 mm"],
      ["Lengths", "159 / 165 / 171 / 177 / 183 cm"],
      ["Core", "Poplar"],
      ["Edges", "XL 2.5 mm"],
      ["Warranty", "2 years"]
    ]
  },

  goggles: {
    label: "Roxy Storm goggles",
    category: "Ski goggles · women",
    name: "Roxy Storm MG",
    images: [IMG + "product-goggles-3.jpg"],
    highlights: [
      "High-contrast ZEISS lens: see bumps and shadows clearly",
      "Speed Connect: change the lens in seconds",
      "Frame made with at least 12% bio-based material",
      "Pink frame, Roxy heart logo on the strap"
    ],
    specs: [
      ["Brand", "Roxy"],
      ["Model", "Storm MG (women's)"],
      ["Lens", "Color Luxe by ZEISS"],
      ["Lens change", "Speed Connect"],
      ["Material", "≥ 12% bio-based TPU"]
    ]
  },

  helmets: {
    label: "Roxy Freebird helmet",
    category: "Ski helmet · women",
    name: "Roxy Freebird MIPS",
    images: [IMG + "product-helmets-1.jpg"],
    highlights: [
      "MIPS layer inside for extra protection in angled impacts",
      "Light: about 550 g in size M",
      "Matches the Roxy goggles on the same wall",
      "More helmets by Quiksilver and other brands next to it"
    ],
    specs: [
      ["Brand", "Roxy"],
      ["Model", "Freebird MIPS"],
      ["Size shown", "M (56–58 cm)"],
      ["Weight", "550 g (size M)"],
      ["Safety standard", "EN 1077:2007, CE"]
    ]
  },

  rental: {
    label: "Equipment rental",
    category: "Equipment rental · 1 week",
    name: "Rental at Caron Ski Shop",
    images: [IMG + "product-rental-1.jpg"],
    highlights: [
      "Rent your gear for the whole week, right here at the desk",
      "Pingwin guests save up to 40% on rental",
      "Pingwin guests also get 15% off anything they buy in the shop",
      "Tax Free: get the tax back at the airport"
    ],
    specs: [
      ["1 week", "Full price → Pingwin price"],
      ["Basic pack", "~~179 €~~ **110 €** (-38%)"],
      ["Premium pack", "~~209 €~~ **130 €** (-38%)"],
      ["Helmet", "~~25 €~~ **15 €** (-40%)"]
    ]
  }
};
