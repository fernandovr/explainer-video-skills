/* Browser Motion Core — deterministic camera rig helpers.
 * Camera keyframes are absolute seconds and can be sampled in any order.
 */
(function (global) {
  "use strict";

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value) || 0));
  }

  function ease(value, name) {
    var t = clamp(value, 0, 1);
    if (name === "smooth") return t * t * (3 - 2 * t);
    if (name === "ease-in") return t * t * t;
    if (name === "ease-out") return 1 - Math.pow(1 - t, 3);
    if (name === "ease-in-out") {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    return t;
  }

  function copyFrame(frame) {
    return {
      at: Number(frame.at) || 0,
      x: Number(frame.x) || 0,
      y: Number(frame.y) || 0,
      zoom: frame.zoom == null ? 1 : Number(frame.zoom),
      rotation: Number(frame.rotation) || 0
    };
  }

  function sampleCamera(keyframes, seconds) {
    if (!Array.isArray(keyframes) || keyframes.length === 0) {
      throw new TypeError("sampleCamera requires at least one keyframe.");
    }
    var frames = keyframes.slice().sort(function (a, b) { return a.at - b.at; });
    var time = Math.max(0, Number(seconds) || 0);
    if (time <= frames[0].at) return copyFrame(frames[0]);
    if (time >= frames[frames.length - 1].at) return copyFrame(frames[frames.length - 1]);

    var left = frames[0];
    var right = frames[frames.length - 1];
    for (var i = 0; i < frames.length - 1; i += 1) {
      if (time >= frames[i].at && time <= frames[i + 1].at) {
        left = frames[i];
        right = frames[i + 1];
        break;
      }
    }

    var span = Math.max(0.000001, right.at - left.at);
    var t = ease((time - left.at) / span, left.ease || "linear");
    var result = { at: time };
    ["x", "y", "zoom", "rotation"].forEach(function (property) {
      var fallback = property === "zoom" ? 1 : 0;
      var a = Number(left[property] == null ? fallback : left[property]);
      var b = Number(right[property] == null ? fallback : right[property]);
      result[property] = a + (b - a) * t;
    });
    return result;
  }

  function cameraTransform(camera, viewportWidth, viewportHeight) {
    var state = camera || {};
    var width = Number(viewportWidth);
    var height = Number(viewportHeight);
    if (!(width > 0) || !(height > 0)) {
      throw new RangeError("cameraTransform requires positive viewport width and height.");
    }
    var x = Number(state.x) || 0;
    var y = Number(state.y) || 0;
    var zoom = Number(state.zoom == null ? 1 : state.zoom);
    if (!Number.isFinite(zoom) || zoom <= 0) zoom = 1;
    var rotation = Number(state.rotation) || 0;
    return "translate(" + (width / 2) + "px, " + (height / 2) +
      "px) rotate(" + (-rotation) + "deg) scale(" + zoom +
      ") translate(" + (-x) + "px, " + (-y) + "px)";
  }

  function parallaxOffset(deltaX, deltaY, factor) {
    var amount = clamp(factor, 0, 1);
    return { x: -Number(deltaX || 0) * amount, y: -Number(deltaY || 0) * amount };
  }

  global.CameraMotion = Object.freeze({
    sampleCamera: sampleCamera,
    cameraTransform: cameraTransform,
    parallaxOffset: parallaxOffset
  });
})(window);
