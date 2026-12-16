// THE "ROOMS" BUTTON (bottom right): the room photos and the Guided tour button stay hidden
// until the visitor opens them, so the 360 photo stays clean (Ben, 16 Dec 2026).
// Press it again to hide them. The look is in components/room-reel.css.
(function () {
  function setUp() {
    var bar = document.getElementById("reel-bar");
    if (!bar || document.getElementById("reel-toggle")) return;
    bar.classList.add("closed");

    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "reel-toggle";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "reel-bar");
    btn.innerHTML = '<i aria-hidden="true"></i><b>Rooms</b>';
    btn.onclick = function () {
      var open = bar.classList.toggle("closed") === false;
      btn.setAttribute("aria-expanded", String(open));
      btn.lastChild.textContent = open ? "Close" : "Rooms";
      if (open && window.RoomReel) window.RoomReel.draw(); // scroll to the room you are in
    };
    document.body.appendChild(btn);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setUp);
  else setUp();
})();
