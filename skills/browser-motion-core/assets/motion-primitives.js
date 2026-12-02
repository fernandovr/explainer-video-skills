/* Browser Motion Core — small deterministic DOM/SVG primitives.
 * No dependencies. Inline this file into standalone browser deliverables.
 */
(function (global) {
  "use strict";

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value) || 0));
  }

  function hashSeed(seed) {
    var text = String(seed == null ? 1 : seed);
    var hash = 2166136261;
    for (var i = 0; i < text.length; i += 1) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function seededRandom(seed) {
    var state = hashSeed(seed);
    return function () {
      state += 0x6D2B79F5;
      var value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  function splitText(element, options) {
    options = options || {};
    var by = options.by === "char" ? "char" : "word";
    if (!element || !element.ownerDocument) {
      throw new TypeError("splitText expects a DOM element.");
    }
    if (element.childElementCount > 0) {
      throw new Error("splitText only accepts a plain-text element; nested markup is preserved.");
    }

    var source = element.textContent || "";
    var tokens;
    if (by === "char") {
      if (global.Intl && global.Intl.Segmenter) {
        var segmenter = new global.Intl.Segmenter(undefined, { granularity: "grapheme" });
        tokens = Array.from(segmenter.segment(source), function (part) { return part.segment; });
      } else {
        tokens = Array.from(source);
      }
    } else {
      tokens = source.match(/\s+|[^\s]+/gu) || [];
    }

    if (!element.hasAttribute("aria-label")) {
      element.setAttribute("aria-label", source);
    }
    var fragment = element.ownerDocument.createDocumentFragment();
    var spans = tokens.map(function (token, index) {
      var span = element.ownerDocument.createElement("span");
      span.className = "motion-unit motion-unit--" + by;
      span.dataset.motionIndex = String(index);
      span.setAttribute("aria-hidden", "true");
      span.textContent = token;
      if (/^\s+$/u.test(token)) {
        span.classList.add("motion-space");
        span.style.whiteSpace = "pre";
      }
      fragment.appendChild(span);
      return span;
    });
    element.replaceChildren(fragment);
    return spans;
  }

  function staggerDelays(count, stepSeconds, options) {
    options = options || {};
    var total = Math.max(0, Math.floor(Number(count) || 0));
    var step = Math.max(0, Number(stepSeconds) || 0);
    var from = options.from || "start";
    var order = Array.from({ length: total }, function (_, index) { return index; });

    if (from === "end") {
      order.reverse();
    } else if (from === "center") {
      var center = (total - 1) / 2;
      order.sort(function (a, b) {
        return Math.abs(a - center) - Math.abs(b - center) || a - b;
      });
    } else if (from === "edges") {
      order.sort(function (a, b) {
        return Math.min(a, total - 1 - a) - Math.min(b, total - 1 - b) || a - b;
      });
    } else if (from === "random") {
      var random = seededRandom(options.seed == null ? 1 : options.seed);
      for (var i = order.length - 1; i > 0; i -= 1) {
        var j = Math.floor(random() * (i + 1));
        var temp = order[i];
        order[i] = order[j];
        order[j] = temp;
      }
    }

    var delays = new Array(total);
    order.forEach(function (elementIndex, position) {
      delays[elementIndex] = position * step;
    });
    return delays;
  }

  function prepareDrawPath(path) {
    if (!path || typeof path.getTotalLength !== "function") {
      throw new TypeError("prepareDrawPath expects an SVG geometry element.");
    }
    var length = path.getTotalLength();
    path.style.fill = "none";
    path.style.strokeDasharray = String(length);
    path.style.strokeDashoffset = String(length);
    return length;
  }

  function setDrawProgress(path, progress, measuredLength) {
    if (!path || typeof path.getTotalLength !== "function") {
      throw new TypeError("setDrawProgress expects an SVG geometry element.");
    }
    var length = Number(measuredLength);
    if (!Number.isFinite(length) || length < 0) length = path.getTotalLength();
    var value = clamp(progress, 0, 1);
    path.style.strokeDasharray = String(length);
    path.style.strokeDashoffset = String(length * (1 - value));
    return value;
  }

  function formatNumber(value) {
    return Number(value.toFixed(3)).toString();
  }

  function roughPolylinePath(points, options) {
    options = options || {};
    if (!Array.isArray(points) || points.length < 2) {
      throw new TypeError("roughPolylinePath requires at least two points.");
    }
    var amplitude = Math.max(0, Number(options.amplitude) || 0);
    var subdivisions = Math.max(1, Math.floor(Number(options.subdivisions) || 4));
    var random = seededRandom(options.seed == null ? 1 : options.seed);
    var output = [];

    var edgeCount = options.closed ? points.length : points.length - 1;
    for (var edge = 0; edge < edgeCount; edge += 1) {
      var a = points[edge];
      var b = points[(edge + 1) % points.length];
      var dx = Number(b.x) - Number(a.x);
      var dy = Number(b.y) - Number(a.y);
      var distance = Math.hypot(dx, dy) || 1;
      var nx = -dy / distance;
      var ny = dx / distance;
      for (var step = edge === 0 ? 0 : 1; step <= subdivisions; step += 1) {
        var t = step / subdivisions;
        var offset = (step === 0 || step === subdivisions) ? 0 : (random() * 2 - 1) * amplitude;
        var x = Number(a.x) + dx * t + nx * offset;
        var y = Number(a.y) + dy * t + ny * offset;
        output.push((output.length ? "L " : "M ") + formatNumber(x) + " " + formatNumber(y));
      }
    }
    if (options.closed) output.push("Z");
    return output.join(" ");
  }

  function morphPathData(fromPath, toPath, progress, options) {
    options = options || {};
    if (!fromPath || !toPath || typeof fromPath.getPointAtLength !== "function" ||
        typeof toPath.getPointAtLength !== "function") {
      throw new TypeError("morphPathData expects two SVG path elements.");
    }
    var samples = Math.max(8, Math.floor(Number(options.samples) || 96));
    var closed = Boolean(options.closed);
    var p = clamp(progress, 0, 1);
    var fromLength = Number(options.fromLength);
    var toLength = Number(options.toLength);
    if (!Number.isFinite(fromLength) || fromLength <= 0) fromLength = fromPath.getTotalLength();
    if (!Number.isFinite(toLength) || toLength <= 0) toLength = toPath.getTotalLength();
    if (!fromLength || !toLength) return "";

    var commands = [];
    var count = closed ? samples : samples + 1;
    for (var i = 0; i < count; i += 1) {
      var ratio = i / samples;
      var a = fromPath.getPointAtLength(fromLength * ratio);
      var b = toPath.getPointAtLength(toLength * ratio);
      var x = a.x + (b.x - a.x) * p;
      var y = a.y + (b.y - a.y) * p;
      commands.push((i === 0 ? "M " : "L ") + formatNumber(x) + " " + formatNumber(y));
    }
    if (closed) commands.push("Z");
    return commands.join(" ");
  }

  global.MotionPrimitives = Object.freeze({
    clamp: clamp,
    seededRandom: seededRandom,
    splitText: splitText,
    staggerDelays: staggerDelays,
    prepareDrawPath: prepareDrawPath,
    setDrawProgress: setDrawProgress,
    roughPolylinePath: roughPolylinePath,
    morphPathData: morphPathData
  });
})(window);
