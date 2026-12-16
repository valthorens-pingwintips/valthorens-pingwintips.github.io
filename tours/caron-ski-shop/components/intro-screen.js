// THE WELCOME SCREEN: logo and two buttons over the first room, which turns slowly behind it.
// "Explore" lets the visitor look around; "Guided tour" starts the automatic walk (guided-tour.js).
(function () {
  function close(viewer, box) {
    box.classList.add("gone");
    setTimeout(function () { box.remove(); }, 700);
    viewer.stopAutoRotate();
  }

  function start(viewer) {
    var box = document.getElementById("intro");
    if (!box) return;
    document.getElementById("intro-subtitle").textContent = window.TOUR.subtitle;
    viewer.on("load", function first() {
      viewer.off("load", first);
      viewer.startAutoRotate(-3);
    });
    document.getElementById("intro-explore").onclick = function () { close(viewer, box); };
    document.getElementById("intro-guided").onclick = function () {
      close(viewer, box);
      setTimeout(GuidedTour.play, 50);
    };
    // focus without scrolling: inside a website a normal focus() can jump the page (Ben, 16 Dec 2026)
    if (!(window.matchMedia && matchMedia("(pointer: coarse)").matches)) {
      try { document.getElementById("intro-explore").focus({ preventScroll: true }); } catch (err) {}
    }
  }

  window.IntroScreen = { start: start };
})();
