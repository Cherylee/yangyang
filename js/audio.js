window.YYDY = window.YYDY || {};

YYDY.Audio = (function () {
  let ctx = null;
  function ac() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, gain, slide) {
    const c = ac();
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, c.currentTime);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, c.currentTime + dur);
    g.gain.setValueAtTime(gain || 0.05, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    o.connect(g).connect(c.destination);
    o.start();
    o.stop(c.currentTime + dur);
  }
  function noise(dur, gain) {
    const c = ac();
    const buffer = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = c.createBufferSource();
    const g = c.createGain();
    const f = c.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = 1800;
    src.buffer = buffer;
    g.gain.value = gain || 0.04;
    src.connect(f).connect(g).connect(c.destination);
    src.start();
  }
  return {
    unlock: ac,
    shear: function () { noise(0.06, 0.035); tone(420, 0.05, "square", 0.015); },
    coin: function () { tone(880, 0.08, "triangle", 0.04, 1320); },
    merge: function () { tone(520, 0.12, "sine", 0.05, 780); tone(780, 0.16, "triangle", 0.03); },
    bald: function () { tone(660, 0.1, "sine", 0.05, 990); },
    boom: function () { noise(0.18, 0.08); tone(120, 0.2, "sawtooth", 0.04, 60); },
    yi: function () { tone(523, 0.18, "triangle", 0.06); tone(659, 0.2, "triangle", 0.05); tone(784, 0.28, "triangle", 0.05); },
    buzz: function () {
      if (navigator.vibrate) navigator.vibrate(12);
    },
    pop: function () {
      if (navigator.vibrate) navigator.vibrate([10, 30, 18]);
    }
  };
})();
