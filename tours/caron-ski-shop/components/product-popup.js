// THE PRODUCT WINDOW: a large photo of a product with its details.
// It opens when someone presses a product button in the tour.
// It reads its content from data/products.js and only shows it; it never changes it.
// Closes with the × button, the Esc key, or a click outside the card.
(function () {
  var box, lastFocus;

  // Small helper: make an element with a class and (optional) text.
  function el(tag, className, text) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (text) e.textContent = text;
    return e;
  }

  // The photo side: one big image + small thumbnails if there are more.
  function drawPhotos(p) {
    var side = el("div", "pp-photos");
    var big = el("img", "pp-big");
    big.src = p.images[0];
    big.alt = p.name;
    side.appendChild(big);

    if (p.images.length > 1) {
      var row = el("div", "pp-thumbs");
      p.images.forEach(function (src, i) {
        var b = el("button", i === 0 ? "on" : "");
        b.type = "button";
        b.setAttribute("aria-label", "Photo " + (i + 1));
        var img = el("img");
        img.src = src;
        img.alt = "";
        b.appendChild(img);
        b.onclick = function () {
          big.src = src;
          row.querySelectorAll("button").forEach(function (x) { x.className = ""; });
          b.className = "on";
        };
        row.appendChild(b);
      });
      side.appendChild(row);
    }
    return side;
  }

  // A value in the details table can mark prices:
  //   ~~179 €~~  = old price, with a slanted line through it
  //   **110 €**  = new price, in bold
  // Example: "~~179 €~~ **110 €** (-38%)". Everything else is plain text.
  function styled(box, text) {
    String(text).split(/(~~[^~]+~~|\*\*[^*]+\*\*)/).forEach(function (part) {
      if (/^~~.*~~$/.test(part)) box.appendChild(el("s", "pp-old", part.slice(2, -2)));
      else if (/^\*\*.*\*\*$/.test(part)) box.appendChild(el("strong", "pp-new", part.slice(2, -2)));
      else if (part) box.appendChild(document.createTextNode(part));
    });
    return box;
  }

  // The text side: category, name, highlights and the specs table.
  function drawDetails(p) {
    var side = el("div", "pp-details");
    side.appendChild(el("p", "pp-category", p.category));
    var title = el("h2", "pp-name", p.name);
    title.id = "pp-title";
    side.appendChild(title);

    var list = el("ul", "pp-highlights");
    (p.highlights || []).forEach(function (h) { list.appendChild(el("li", "", h)); });
    side.appendChild(list);

    var table = el("dl", "pp-specs");
    (p.specs || []).forEach(function (row) {
      table.appendChild(el("dt", "", row[0]));
      table.appendChild(styled(el("dd", ""), row[1]));
    });
    side.appendChild(table);
    return side;
  }

  // Move the keyboard focus without scrolling. Inside a website (iframe), a normal focus()
  // makes iPhones jump the whole page to the top (Ben, 16 Dec 2026). On touch screens we skip it.
  function calmFocus(e) {
    if (window.matchMedia && matchMedia("(pointer: coarse)").matches) return;
    try { e.focus({ preventScroll: true }); } catch (err) { /* very old browser: no focus */ }
  }

  function close() {
    if (!box) return;
    box.remove();
    box = null;
    document.removeEventListener("keydown", onKey);
    if (lastFocus) calmFocus(lastFocus);
  }

  function onKey(e) { if (e.key === "Escape") close(); }

  // Open the window for one product id ("tv", "fridge", ...).
  function open(id) {
    var p = window.PRODUCTS[id];
    if (!p) return;
    close();
    lastFocus = document.activeElement;

    box = el("div", "pp-backdrop");
    box.onclick = function (e) { if (e.target === box) close(); };

    var card = el("div", "pp-card");
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-modal", "true");
    card.setAttribute("aria-labelledby", "pp-title");

    var x = el("button", "pp-close", "×");
    x.type = "button";
    x.setAttribute("aria-label", "Close");
    x.onclick = close;

    card.appendChild(x);
    card.appendChild(drawPhotos(p));
    card.appendChild(drawDetails(p));
    box.appendChild(card);
    document.body.appendChild(box);

    document.addEventListener("keydown", onKey);
    calmFocus(x);
  }

  window.ProductPopup = { open: open, close: close };
})();
