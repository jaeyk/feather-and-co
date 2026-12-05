// Cozy Web Audio synthesizer for Grow Your Bushtit!
// Zero external audio files required — works offline and on GitHub Pages.

const SETTINGS_KEY = 'grow_your_bushtit_audio_v1';

// Soft pentatonic courtyard melody (frequencies in Hz, C major / warm kalimba feel)
const MELODY_PATTERN = [
  523.25, // C5
  659.25, // E5
  783.99, // G5
  659.25, // E5
  587.33, // D5
  0,      // gentle rest
  440.0,  // A4
  523.25, // C5
  659.25, // E5
  587.33, // D5
  523.25, // C5
  0,      // rest
  392.0,  // G4
  440.0,  // A4
  523.25, // C5
  659.25, // E5
  587.33, // D5
  523.25, // C5
  440.0,  // A4
  392.0,  // G4
  523.25, // C5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  783.99, // G5
  659.25, // E5
  587.33, // D5
  0,      // rest
  523.25, // C5
  0,      // rest
  392.0,  // G4
  0,      // rest
];

const BASS_PATTERN = [
  261.63, // C4
  0,
  196.0,  // G3
  0,
  220.0,  // A3
  0,
  174.61, // F3
  0,
];

class BushtitSoundEngine {
  constructor() {
    this.ctx = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.musicTimer = null;
    this.stepIndex = 0;
    this.isUnlocked = false;
    this.duckTimeout = null;

    const saved = this.loadSettings();
    this.sfxEnabled = saved.sfxEnabled;
    this.musicEnabled = saved.musicEnabled;

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.pauseMusicLoop();
        } else if (this.musicEnabled && this.isUnlocked) {
          this.startMusicLoop();
        }
      });
    }
  }

  loadSettings() {
    try {
      const raw = window.localStorage.getItem(SETTINGS_KEY);
      if (!raw) return { sfxEnabled: true, musicEnabled: true };
      const parsed = JSON.parse(raw);
      return {
        sfxEnabled: parsed.sfxEnabled !== false,
        musicEnabled: parsed.musicEnabled !== false,
      };
    } catch {
      return { sfxEnabled: true, musicEnabled: true };
    }
  }

  saveSettings() {
    try {
      window.localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({
          sfxEnabled: this.sfxEnabled,
          musicEnabled: this.musicEnabled,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.08;
      this.musicGain.connect(this.ctx.destination);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.24;
      this.sfxGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.isUnlocked = true;
    if (this.musicEnabled && !this.musicTimer) {
      this.startMusicLoop();
    }
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = Boolean(enabled);
    this.saveSettings();
    if (this.sfxEnabled) {
      this.unlock();
      this.playClick();
    }
  }

  setMusicEnabled(enabled) {
    this.musicEnabled = Boolean(enabled);
    this.saveSettings();
    if (this.musicEnabled) {
      this.unlock();
      this.startMusicLoop();
    } else {
      this.pauseMusicLoop();
    }
  }

  startMusicLoop() {
    if (!this.musicEnabled || this.musicTimer) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const tickMs = 340; // Relaxed ~88 BPM cozy stroll
    this.musicTimer = window.setInterval(() => {
      if (!this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;

      const now = this.ctx.currentTime;
      const melodyFreq = MELODY_PATTERN[this.stepIndex % MELODY_PATTERN.length];
      const bassFreq = BASS_PATTERN[this.stepIndex % BASS_PATTERN.length];

      if (melodyFreq > 0) {
        this.playMusicTone(melodyFreq, now, 0.32, 'triangle', 0.55);
        // Subtle soft octave shimmer on accented notes
        if (this.stepIndex % 8 === 0) {
          this.playMusicTone(melodyFreq * 2, now + 0.01, 0.22, 'sine', 0.14);
        }
      }

      if (bassFreq > 0) {
        this.playMusicTone(bassFreq, now, 0.52, 'sine', 0.42);
      }

      this.stepIndex = (this.stepIndex + 1) % MELODY_PATTERN.length;
    }, tickMs);
  }

  pauseMusicLoop() {
    if (this.musicTimer) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  duckMusic(durationMs = 2600) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setTargetAtTime(0.018, now, 0.05);

    if (this.duckTimeout) window.clearTimeout(this.duckTimeout);
    this.duckTimeout = window.setTimeout(() => {
      if (!this.ctx || !this.musicGain) return;
      this.musicGain.gain.setTargetAtTime(0.08, this.ctx.currentTime, 0.25);
    }, durationMs);
  }

  playMusicTone(freq, startTime, duration, type = 'triangle', volume = 0.5) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.musicGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  playTone(freq, { delay = 0, duration = 0.15, type = 'triangle', volume = 0.5, slideTo = null } = {}) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    this.unlock();

    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
    }

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(start);
    osc.stop(start + duration + 0.03);
  }

  // Soft wooden marimba pop for buttons & tabs
  playClick() {
    this.playTone(540, { duration: 0.075, type: 'triangle', volume: 0.45, slideTo: 620 });
  }

  // Flagstone pebble tap (higher when adding, softer lower when removing)
  playTileTap(isSelected = true) {
    if (isSelected) {
      this.playTone(620, { duration: 0.09, type: 'triangle', volume: 0.48, slideTo: 740 });
    } else {
      this.playTone(420, { duration: 0.08, type: 'sine', volume: 0.35, slideTo: 350 });
    }
  }

  // Bubbly Glow-Germ water drop pour with rising beaker pitch
  playPour(isAdding = true, levelIndex = 1) {
    const base = 360 + Math.min(10, Math.max(0, levelIndex)) * 42;
    if (isAdding) {
      this.playTone(base, { duration: 0.12, type: 'sine', volume: 0.55, slideTo: base * 1.45 });
      this.playTone(base * 1.5, { delay: 0.05, duration: 0.09, type: 'triangle', volume: 0.25 });
    } else {
      this.playTone(base * 1.15, { duration: 0.11, type: 'sine', volume: 0.42, slideTo: base * 0.78 });
    }
  }

  // Adorable tiny Bushtit "tsee-tsee!" double chirp
  playChirp() {
    this.playTone(1750, { duration: 0.075, type: 'sine', volume: 0.28, slideTo: 2350 });
    this.playTone(1950, { delay: 0.09, duration: 0.085, type: 'sine', volume: 0.3, slideTo: 2550 });
  }

  // Cheerful Acorn Coin clink
  playCoin() {
    this.playTone(987.77, { duration: 0.11, type: 'triangle', volume: 0.5 }); // B5
    this.playTone(1318.51, { delay: 0.08, duration: 0.24, type: 'sine', volume: 0.52 }); // E6
  }

  // Gentle curious bell when opening a hint or story
  playHint() {
    this.playTone(587.33, { duration: 0.12, type: 'triangle', volume: 0.42 }); // D5
    this.playTone(739.99, { delay: 0.08, duration: 0.16, type: 'sine', volume: 0.42 }); // F#5
  }

  // Warm non-punitive wooden knock (never a harsh buzzer!)
  playGentleOops() {
    this.playTone(330, { duration: 0.12, type: 'triangle', volume: 0.4 });
    this.playTone(277, { delay: 0.1, duration: 0.16, type: 'triangle', volume: 0.35 });
  }

  // Sparkling crystal / glaze / order success chime
  playSuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, i) => {
      this.playTone(freq, {
        delay: i * 0.075,
        duration: 0.28,
        type: i === 3 ? 'sine' : 'triangle',
        volume: 0.5,
      });
    });
    this.playTone(1567.98, { delay: 0.26, duration: 0.36, type: 'sine', volume: 0.25 }); // G6 sparkle
  }

  // GRAND LEVEL-UP CEREMONY FANFARE!
  playLevelUpCeremony() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this.duckMusic(2800);

    // Phase 1: Warm ceremonial trumpet-like rising chord motif
    const fanfare = [
      { freq: 523.25, delay: 0.0, duration: 0.16, vol: 0.55 },  // C5
      { freq: 659.25, delay: 0.14, duration: 0.16, vol: 0.55 }, // E5
      { freq: 783.99, delay: 0.28, duration: 0.18, vol: 0.58 }, // G5
      { freq: 1046.5, delay: 0.46, duration: 0.32, vol: 0.65 }, // C6!
      // Harmony under C6
      { freq: 659.25, delay: 0.46, duration: 0.32, vol: 0.32 },
      { freq: 783.99, delay: 0.46, duration: 0.32, vol: 0.32 },

      // Phase 2: Triumphant grand flourish!
      { freq: 880.0, delay: 0.84, duration: 0.16, vol: 0.55 },  // A5
      { freq: 987.77, delay: 0.98, duration: 0.16, vol: 0.58 }, // B5
      { freq: 1046.5, delay: 1.14, duration: 0.65, vol: 0.68 }, // C6
      { freq: 1318.51, delay: 1.18, duration: 0.65, vol: 0.46 }, // E6
      { freq: 1567.98, delay: 1.24, duration: 0.72, vol: 0.42 }, // G6
    ];

    fanfare.forEach((n) => {
      this.playTone(n.freq, {
        delay: n.delay,
        duration: n.duration,
        type: 'triangle',
        volume: n.vol,
      });
    });

    // Phase 3: Shimmering starlight glockenspiel sparkle cascade
    const sparkles = [1567.98, 1760.0, 2093.0, 2637.02];
    sparkles.forEach((freq, idx) => {
      this.playTone(freq, {
        delay: 1.45 + idx * 0.085,
        duration: 0.35,
        type: 'sine',
        volume: 0.22,
      });
    });

    // Phase 4: Happy celebrating Bushtit double-chirp!
    this.playTone(1850, { delay: 1.9, duration: 0.08, type: 'sine', volume: 0.28, slideTo: 2450 });
    this.playTone(2050, { delay: 2.02, duration: 0.1, type: 'sine', volume: 0.3, slideTo: 2680 });
  }
}

export const soundEngine = new BushtitSoundEngine();
