// Shared page behaviour for every page of the site. Pages work without it.
(function () {
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Hide the disclosure bar on the first scroll, without making the page jump.
  var bar = document.getElementById("disclosure-bar");
  function hideBar() {
    if (!bar || window.scrollY <= 0) return;
    var h = bar.offsetHeight;
    bar.remove();
    window.scrollBy(0, -h);
    window.removeEventListener("scroll", hideBar);
  }
  window.addEventListener("scroll", hideBar, { passive: true });

  // Gentle fade-in as sections scroll into view (skipped for reduced motion or old browsers).
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll(".card, .guide-tile, .shop-tile, .section h2"), function (el) {
      el.classList.add("reveal"); io.observe(el);
    });
  }

  // ---------- Outdoor dining table size calculator ----------
  // Rules of thumb (explained on the page): 24" of edge per person snug, 30" comfortable;
  // rectangles lose ~12" to legs/corners and seat one at each end when >= 36" deep;
  // round tables use the circumference; 36" clearance behind chairs, 48" to walk behind.
  var tf = document.getElementById("table-form");
  if (tf) {
    var SNUG = 24, COMFY = 30;
    function rectSeats(L, W, per) { return 2 * Math.max(0, Math.floor((L - 12) / per)) + (W >= 36 ? 2 : 0); }
    function roundSeats(D, per) { return Math.floor(Math.PI * D / per); }
    function squareSeats(S, per) { return 4 * Math.max(1, Math.floor(S / per)); }
    function seatsOf(c, per) {
      var L = +c.getAttribute("data-len"), W = +c.getAttribute("data-wid"), sh = c.getAttribute("data-shape");
      return sh === "rect" ? rectSeats(L, W, per) : sh === "round" ? roundSeats(L, per) : squareSeats(L, per);
    }
    function ft(inches) { return (Math.round(inches / 12 * 2) / 2) + " ft"; }
    function run() {
      var n = Math.max(2, Math.min(14, Math.round(+tf.elements.guests.value || 0)));
      var shape = tf.elements.shape.value;
      // Rectangle: ends take one each from 5 people up, the rest split along the two sides.
      var ends = n >= 5 ? 2 : 0, perSide = Math.ceil((n - ends) / 2);
      var rLo = perSide * SNUG + 12, rHi = perSide * COMFY + 12;
      // Round: same seat width around the edge; nothing smaller than a 30" bistro table.
      var dLo = Math.max(30, n * SNUG / Math.PI), dHi = Math.max(30, n * COMFY / Math.PI);
      var roundMain = shape === "round" && n <= 8;
      var rectTxt = Math.round(rLo) + "–" + Math.round(rHi) + "\" long", roundTxt = (Math.round(dLo) === Math.round(dHi) ? "about " + Math.round(dHi) : Math.round(dLo) + "–" + Math.round(dHi)) + "\" across";
      document.getElementById("t-rect").textContent = roundMain ? "A round table " + roundTxt : rectTxt;
      document.getElementById("t-round").textContent = n > 8 ? "Past 8 people, a rectangular table is the practical shape."
        : roundMain ? "or a rectangular table " + rectTxt + "." : "or a round table " + roundTxt + ".";
      var depth = n >= 5 ? 40 : 36;
      var needL = roundMain ? dHi + 72 : rHi + 72, needW = roundMain ? dHi + 72 : depth + 72;
      document.getElementById("t-space").textContent = "Patio space with chairs pulled out: about " + ft(needL) + " × " + ft(needW) +
        " (" + ft(needL + 24) + " × " + ft(needW + 24) + " if people walk behind chairs).";
      var pl = +tf.elements.plen.value, pw = +tf.elements.pwid.value, fit = document.getElementById("t-fit");
      if (pl && pw) {
        var a = Math.max(pl, pw) * 12, b = Math.min(pl, pw) * 12;
        fit.textContent = (a >= needL && b >= needW) ? "✓ That fits your " + pl + " × " + pw + " ft patio."
          : "Your " + pl + " × " + pw + " ft patio is tight for this: consider fewer seats, a bench on one side, or a round table.";
      } else { fit.textContent = ""; }
      var shown = 0;
      Array.prototype.forEach.call(document.querySelectorAll(".fit-card"), function (c) {
        var sh = c.getAttribute("data-shape"), hi = seatsOf(c, SNUG), lo = seatsOf(c, COMFY);
        var shapeOk = shape === "any" || (shape === "rect" ? sh === "rect" : sh !== "rect");
        var ok = shapeOk && hi >= n && lo <= Math.max(n + 1, 4);
        c.hidden = !ok;
        c.querySelector(".fit-note").textContent = "Seats " + (lo === hi ? hi : lo + "–" + hi);
        if (ok) shown++;
      });
      document.getElementById("t-count").textContent = shown
        ? "Teak tables for " + n + " people"
        : "No single teak table here seats " + n + " - try two tables, or a different shape";
    }
    tf.addEventListener("input", run); tf.addEventListener("change", run);
    run();
  }
})();
