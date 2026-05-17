// StarBuddy — Web Audio Sound Engine

const SoundEngine = (() => {
  let ctx = null;

  function getCtx() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  }

  function playTone(freq, type = 'sine', duration = 0.3, gain = 0.3, delay = 0) {
    try {
      const c = getCtx();
      const osc = c.createOscillator();
      const vol = c.createGain();
      osc.connect(vol);
      vol.connect(c.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, c.currentTime + delay);
      vol.gain.setValueAtTime(gain, c.currentTime + delay);
      vol.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + duration);
      osc.start(c.currentTime + delay);
      osc.stop(c.currentTime + delay + duration);
    } catch(e) {}
  }

  function playChord(freqs, duration = 0.5, gain = 0.2) {
    freqs.forEach(f => playTone(f, 'sine', duration, gain));
  }

  const sounds = {
    taskDone: () => {
      playTone(523, 'sine', 0.15, 0.3);
      playTone(659, 'sine', 0.15, 0.3, 0.1);
      playTone(784, 'sine', 0.25, 0.3, 0.2);
    },
    levelUp: () => {
      [523,587,659,698,784].forEach((f, i) => playTone(f, 'sine', 0.2, 0.3, i * 0.1));
    },
    coinEarned: () => {
      playTone(880, 'sine', 0.1, 0.3);
      playTone(1100, 'sine', 0.1, 0.3, 0.08);
    },
    alarmSpace: () => {
      const notes = [440, 523, 659, 784, 880];
      notes.forEach((n, i) => {
        playTone(n, 'square', 0.3, 0.2, i * 0.2);
        playTone(n * 2, 'sine', 0.2, 0.05, i * 0.2);
      });
    },
    alarmJungle: () => {
      [220, 277, 330, 277, 220].forEach((n, i) => playTone(n, 'triangle', 0.35, 0.25, i * 0.2));
    },
    alarmPrincess: () => {
      [659, 784, 880, 988, 1047].forEach((n, i) => {
        playTone(n, 'sine', 0.2, 0.2, i * 0.12);
        if(i % 2 === 0) playTone(n * 1.5, 'sine', 0.1, 0.08, i * 0.12);
      });
    },
    alarmRobot: () => {
      [110, 220, 110, 330, 110, 440].forEach((n, i) => playTone(n, 'sawtooth', 0.25, 0.2, i * 0.15));
    },
    alarmOcean: () => {
      [196, 247, 330, 392, 494].forEach((n, i) => playTone(n, 'sine', 0.4, 0.15, i * 0.25));
    },
    alarmDino: () => {
      [55, 73, 55, 87, 55].forEach((n, i) => playTone(n, 'sawtooth', 0.3, 0.3, i * 0.2));
    },
    badge: () => {
      playChord([523, 659, 784], 0.5, 0.2);
      setTimeout(() => playChord([659, 784, 988], 0.5, 0.2), 300);
    },
    click: () => playTone(600, 'sine', 0.08, 0.15),
    error: () => {
      playTone(200, 'sawtooth', 0.2, 0.3);
      playTone(180, 'sawtooth', 0.2, 0.3, 0.15);
    },
    confetti: () => {
      [784, 880, 988, 1047, 1175].forEach((n, i) => playTone(n, 'sine', 0.15, 0.2, i * 0.06));
    },
    starCatch: () => {
      playTone(1047, 'sine', 0.12, 0.3);
      playTone(1319, 'sine', 0.12, 0.3, 0.08);
    }
  };

  // Looping alarm with interval
  let alarmInterval = null;

  function startAlarm(theme = 'space') {
    const soundMap = {
      space: sounds.alarmSpace, jungle: sounds.alarmJungle, princess: sounds.alarmPrincess,
      robot: sounds.alarmRobot, ocean: sounds.alarmOcean, dino: sounds.alarmDino
    };
    const fn = soundMap[theme] || sounds.alarmSpace;
    fn();
    alarmInterval = setInterval(fn, 1500);
  }

  function stopAlarm() {
    if (alarmInterval) { clearInterval(alarmInterval); alarmInterval = null; }
  }

  return { play: (name) => sounds[name] && sounds[name](), startAlarm, stopAlarm, resume: () => { if(ctx && ctx.state === 'suspended') ctx.resume(); } };
})();
