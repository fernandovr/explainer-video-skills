/* Browser Motion Core — lightweight procedural sound cues.
 * Sound is playback-only: seeking a still frame must never trigger audio.
 */
(function (global) {
  "use strict";

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value) || 0));
  }

  function createMotionAudioEngine(context, options) {
    if (!context || typeof context.createOscillator !== "function") {
      throw new TypeError("A user-created Web Audio AudioContext is required.");
    }
    options = options || {};
    var master = context.createGain();
    master.gain.value = clamp(options.masterGain == null ? 0.16 : options.masterGain, 0, 1);
    master.connect(context.destination);
    var active = new Set();

    function play(cue, when) {
      cue = cue || {};
      var start = Math.max(context.currentTime, Number(when) || context.currentTime);
      var duration = clamp(cue.duration == null ? 0.12 : cue.duration, 0.025, 3);
      var attack = clamp(cue.attack == null ? 0.008 : cue.attack, 0.001, duration * 0.6);
      var peak = clamp(cue.gain == null ? 0.22 : cue.gain, 0.001, 0.8);
      var initialFrequency = clamp(cue.frequency == null ? 660 : cue.frequency, 30, 12000);
      var endFrequency = clamp(cue.endFrequency == null ? initialFrequency : cue.endFrequency, 30, 12000);
      var pan = clamp(cue.pan, -1, 1);
      var brightness = clamp(cue.brightness == null ? 0.55 : cue.brightness, 0, 1);

      var oscillator = context.createOscillator();
      var envelope = context.createGain();
      var filter = context.createBiquadFilter();
      var panner = context.createStereoPanner ? context.createStereoPanner() : null;
      var allowedTypes = ["sine", "triangle", "square", "sawtooth"];

      oscillator.type = allowedTypes.indexOf(cue.wave) >= 0 ? cue.wave : "sine";
      oscillator.frequency.setValueAtTime(initialFrequency, start);
      oscillator.frequency.linearRampToValueAtTime(endFrequency, start + duration);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(500 + brightness * 7500, start);
      filter.Q.setValueAtTime(0.55, start);
      envelope.gain.setValueAtTime(0.0001, start);
      envelope.gain.linearRampToValueAtTime(peak, start + attack);
      envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      oscillator.connect(filter);
      filter.connect(envelope);
      if (panner) {
        panner.pan.setValueAtTime(pan, start);
        envelope.connect(panner);
        panner.connect(master);
      } else {
        envelope.connect(master);
      }

      var record = { oscillator: oscillator, envelope: envelope, filter: filter, panner: panner };
      active.add(record);
      oscillator.onended = function () {
        active.delete(record);
        oscillator.disconnect();
        filter.disconnect();
        envelope.disconnect();
        if (panner) panner.disconnect();
      };
      oscillator.start(start);
      oscillator.stop(start + duration + 0.02);
      return record;
    }

    function schedule(cues, fromSeconds) {
      var offset = Math.max(0, Number(fromSeconds) || 0);
      var baseTime = context.currentTime;
      return (cues || [])
        .filter(function (cue) { return Number(cue.at) >= offset; })
        .slice()
        .sort(function (a, b) { return a.at - b.at; })
        .map(function (cue) {
          return play(cue, baseTime + Math.max(0, Number(cue.at) - offset));
        });
    }

    function cancel() {
      active.forEach(function (record) {
        try { record.oscillator.stop(); } catch (error) { /* already stopped */ }
      });
      active.clear();
    }

    function setMasterGain(value) {
      master.gain.setTargetAtTime(clamp(value, 0, 1), context.currentTime, 0.02);
    }

    return Object.freeze({
      play: play,
      schedule: schedule,
      cancel: cancel,
      setMasterGain: setMasterGain,
      dispose: function () {
        cancel();
        master.disconnect();
      }
    });
  }

  global.MotionAudio = Object.freeze({ createMotionAudioEngine: createMotionAudioEngine });
})(window);
