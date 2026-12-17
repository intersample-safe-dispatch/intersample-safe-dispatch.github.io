/* Frame slider: the simulation code rendered one image per parameter value in advance (make_video.save_frames);
   the slider only swaps images, so every number on the page comes from the same result files as the paper. */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll(".frame-slider"), function (box) {
    var img = box.querySelector("img");
    var input = box.querySelector("input[type=range]");
    var out = box.querySelector("output");
    var pattern = box.dataset.frames;
    var count = parseInt(box.dataset.count, 10);
    var values = box.dataset.values ? JSON.parse(box.dataset.values) : [];
    var ver = box.dataset.version ? "?v=" + box.dataset.version : "";
    var cache = {};
    function url(i) { return pattern.replace("{i}", i) + ver; }
    function warm(i) { if (i >= 0 && i < count && !cache[i]) { cache[i] = new Image(); cache[i].src = url(i); } }
    function show(i) {
      img.src = url(i);
      if (out) out.textContent = values.length ? values[i] : String(i);
      warm(i - 1); warm(i + 1);
    }
    input.addEventListener("input", function () { show(parseInt(input.value, 10)); });
    show(parseInt(input.value, 10));
  });
})();
