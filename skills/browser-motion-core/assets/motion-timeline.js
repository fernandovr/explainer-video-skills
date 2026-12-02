/* Browser Motion Core — dependency-free master timeline.
 * Inline this file into a standalone HTML deliverable.
 * Times passed to seek()/renderers are seconds; WAAPI durations are milliseconds.
 */
(function (global) {
  "use strict";

  class BrowserMotionTimeline {
    constructor(options = {}) {
      this.duration = Math.max(0, Number(options.duration) || 0);
      this.currentTime = 0;
      this.animations = [];
      this.renderers = [];
      this.playing = false;
      this._raf = 0;
      this._startedAt = 0;
      this._reducedMotion = global.matchMedia
        ? global.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
    }

    animate(element, keyframes, options = {}) {
      if (!element || typeof element.animate !== "function") {
        throw new TypeError("timeline.animate requires an element with Element.animate().");
      }

      const at = Math.max(0, Number(options.at) || 0);
      const duration = Math.max(0, Number(options.duration) || 0);
      const userDelay = Math.max(0, Number(options.delay) || 0);
      const animation = element.animate(keyframes, {
        ...options,
        delay: at * 1000 + userDelay,
        duration,
        fill: options.fill || "both"
      });

      animation.pause();
      animation.currentTime = 0;
      this.animations.push(animation);

      const endDelay = Math.max(0, Number(options.endDelay) || 0);
      this.duration = Math.max(this.duration, at + (userDelay + duration + endDelay) / 1000);
      return animation;
    }

    addAnimation(animation) {
      if (!animation || typeof animation.pause !== "function") {
        throw new TypeError("addAnimation expects a Web Animations API Animation.");
      }
      animation.pause();
      this.animations.push(animation);
      const timing = animation.effect && animation.effect.getTiming
        ? animation.effect.getTiming()
        : {};
      const delay = Math.max(0, Number(timing.delay) || 0);
      const duration = timing.duration === "auto" ? 0 : Math.max(0, Number(timing.duration) || 0);
      this.duration = Math.max(this.duration, (delay + duration) / 1000);
      return animation;
    }

    addRenderer(callback) {
      if (typeof callback !== "function") {
        throw new TypeError("addRenderer expects a function(seconds, progress).");
      }
      this.renderers.push(callback);
      callback(this.currentTime, this.duration ? this.currentTime / this.duration : 0);
      return callback;
    }

    _render(seconds) {
      const progress = this.duration ? Math.min(1, Math.max(0, seconds / this.duration)) : 0;
      for (const render of this.renderers) render(seconds, progress);
      if (typeof this.onUpdate === "function") this.onUpdate(seconds, progress);
    }

    seek(seconds) {
      this.pause();
      const value = Number(seconds);
      if (!Number.isFinite(value) || value < 0) {
        throw new RangeError("Timeline time must be a finite, non-negative number of seconds.");
      }
      this.currentTime = this.duration ? Math.min(value, this.duration) : value;
      const milliseconds = this.currentTime * 1000;
      for (const animation of this.animations) {
        animation.pause();
        animation.currentTime = milliseconds;
      }
      this._render(this.currentTime);
      return this.currentTime;
    }

    play() {
      if (this.playing) return;
      if (this._reducedMotion) {
        this.finish();
        return;
      }
      if (this.duration && this.currentTime >= this.duration) this.seek(0);

      this.playing = true;
      this._startedAt = performance.now() - this.currentTime * 1000;
      const startMs = this.currentTime * 1000;

      for (const animation of this.animations) {
        animation.pause();
        animation.currentTime = startMs;
        animation.play();
      }

      const tick = (now) => {
        if (!this.playing) return;
        this.currentTime = Math.max(0, (now - this._startedAt) / 1000);
        if (this.duration && this.currentTime >= this.duration) {
          this.finish();
          return;
        }
        this._render(this.currentTime);
        this._raf = requestAnimationFrame(tick);
      };

      this._render(this.currentTime);
      this._raf = requestAnimationFrame(tick);
    }

    pause() {
      if (this.playing) {
        this.currentTime = Math.max(0, (performance.now() - this._startedAt) / 1000);
      }
      this.playing = false;
      if (this._raf) cancelAnimationFrame(this._raf);
      this._raf = 0;
      for (const animation of this.animations) animation.pause();
      this._render(this.currentTime);
      return this.currentTime;
    }

    finish() {
      this.playing = false;
      if (this._raf) cancelAnimationFrame(this._raf);
      this._raf = 0;
      const end = this.duration || this.currentTime;
      this.currentTime = end;
      for (const animation of this.animations) {
        animation.pause();
        animation.currentTime = end * 1000;
      }
      this._render(end);
      return end;
    }

    startFromQuery() {
      const raw = new URLSearchParams(global.location.search).get("t");
      if (raw !== null) {
        const time = Number(raw);
        if (!Number.isFinite(time) || time < 0) {
          throw new RangeError("The ?t= value must be a non-negative number of seconds.");
        }
        this.seek(time);
      } else {
        this.play();
      }
      global.__ready = true;
      return this.currentTime;
    }

    destroy() {
      this.pause();
      for (const animation of this.animations) animation.cancel();
      this.animations.length = 0;
      this.renderers.length = 0;
    }
  }

  global.BrowserMotionTimeline = BrowserMotionTimeline;
})(window);
