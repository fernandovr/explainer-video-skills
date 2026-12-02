/* Whiteboard marker hand controller.
 * The shared SVG asset is 400x470 user units; its nib anchor is (12, 10).
 * The marker's nib-to-body axis is approximately 50.5 degrees.
 */
(function (global) {
  "use strict";

  var DEFAULTS = Object.freeze({
    nibX: 12,
    nibY: 10,
    penAxisDegrees: 50.5,
    scale: 0.8,
    tangentWindow: 4
  });

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value) || 0));
  }

  function position(group, path, progress, options) {
    options = options || {};
    if (!group || typeof group.setAttribute !== "function") {
      throw new TypeError("position expects an SVG <g> that contains the marker-hand image.");
    }
    if (!path || typeof path.getPointAtLength !== "function") {
      throw new TypeError("position expects an SVG path with getPointAtLength().");
    }

    var length = Number(options.pathLength);
    if (!Number.isFinite(length) || length <= 0) length = path.getTotalLength();
    if (!Number.isFinite(length) || length <= 0) {
      throw new RangeError("The drawing path must have a measurable positive length.");
    }

    var p = clamp(progress, 0, 1);
    var distance = length * p;
    var windowSize = Math.max(0.25, Number(options.tangentWindow) || DEFAULTS.tangentWindow);
    var beforeDistance = Math.max(0, distance - windowSize);
    var afterDistance = Math.min(length, distance + windowSize);

    if (afterDistance - beforeDistance < 0.001) {
      beforeDistance = Math.max(0, distance - 0.5);
      afterDistance = Math.min(length, distance + 0.5);
    }

    var point = path.getPointAtLength(distance);
    var before = path.getPointAtLength(beforeDistance);
    var after = path.getPointAtLength(afterDistance);
    var dx = after.x - before.x;
    var dy = after.y - before.y;
    var tangentDegrees = Math.atan2(dy, dx) * 180 / Math.PI;
    if (!Number.isFinite(tangentDegrees)) {
      tangentDegrees = Number(options.fallbackAngle) || 0;
    }

    var nibX = Number.isFinite(Number(options.nibX)) ? Number(options.nibX) : DEFAULTS.nibX;
    var nibY = Number.isFinite(Number(options.nibY)) ? Number(options.nibY) : DEFAULTS.nibY;
    var sourceAxis = Number.isFinite(Number(options.penAxisDegrees))
      ? Number(options.penAxisDegrees)
      : DEFAULTS.penAxisDegrees;
    var direction = Number(options.direction) < 0 ? -1 : 1;
    var travelAngle = tangentDegrees + (direction < 0 ? 180 : 0);
    var rotation = travelAngle - sourceAxis + (Number(options.rotationOffset) || 0);
    var scale = clamp(options.scale == null ? DEFAULTS.scale : options.scale, 0.1, 2);

    group.setAttribute(
      "transform",
      "translate(" + point.x.toFixed(3) + " " + point.y.toFixed(3) + ") " +
      "rotate(" + rotation.toFixed(3) + ") " +
      "scale(" + scale.toFixed(4) + ") " +
      "translate(" + (-nibX) + " " + (-nibY) + ")"
    );

    return {
      x: point.x,
      y: point.y,
      progress: p,
      tangentDegrees: tangentDegrees,
      direction: direction,
      rotationDegrees: rotation,
      scale: scale
    };
  }

  function setVisible(group, visible) {
    if (!group || typeof group.setAttribute !== "function") {
      throw new TypeError("setVisible expects an SVG element.");
    }
    group.setAttribute("visibility", visible ? "visible" : "hidden");
  }

  global.WhiteboardMarkerHand = Object.freeze({
    defaults: DEFAULTS,
    position: position,
    setVisible: setVisible
  });
})(window);
