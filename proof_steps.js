/* Proof, step by step: shows one step at a time and highlights the matching box in the proof map.
   Steps are the .proof-step blocks inside .step-panel; boxes are the .node groups with the same data-step. */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll(".proof-steps"), function (root) {
    var steps = Array.prototype.slice.call(root.querySelectorAll(".proof-step"));
    var nodes = Array.prototype.slice.call(root.querySelectorAll(".node[data-step]"));
    var prev = root.querySelector(".step-prev"), next = root.querySelector(".step-next"), count = root.querySelector(".step-count");
    var of = count ? (count.dataset.of || "of") : "of";
    var cur = 0;
    function show(i) {
      cur = Math.max(0, Math.min(steps.length - 1, i));
      steps.forEach(function (s, j) { s.hidden = j !== cur; });
      nodes.forEach(function (n) {
        var j = parseInt(n.dataset.step, 10);
        n.classList.toggle("active", j === cur); n.classList.toggle("done", j < cur);
        n.setAttribute("aria-current", j === cur ? "step" : "false");
      });
      if (prev) prev.disabled = cur === 0;
      if (next) next.disabled = cur === steps.length - 1;
      if (count) count.textContent = (cur + 1) + " " + of + " " + steps.length;
    }
    if (prev) prev.addEventListener("click", function () { show(cur - 1); });
    if (next) next.addEventListener("click", function () { show(cur + 1); });
    nodes.forEach(function (n) {
      n.setAttribute("tabindex", "0"); n.setAttribute("role", "button");
      n.addEventListener("click", function () { show(parseInt(n.dataset.step, 10)); });
      n.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(parseInt(n.dataset.step, 10)); } });
    });
    root.addEventListener("keydown", function (e) {
      if (e.target.closest && e.target.closest("button,.node")) {
        if (e.key === "ArrowRight") show(cur + 1); else if (e.key === "ArrowLeft") show(cur - 1);
      }
    });
    show(0);
  });
})();
