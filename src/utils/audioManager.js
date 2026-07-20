import { Howl, Howler } from "howler";

/**
 * Central ambient-audio manager.
 *
 * No audio files ship with this project (see /public/audio/README.md) —
 * every Howl is created defensively so a missing file just means silence,
 * never a thrown error or a broken scene. Drop real files into
 * /public/audio using the same names and everything here starts working
 * with zero code changes.
 */

const TRACKS = {
  piano: { src: "/audio/piano.mp3", loop: true, volume: 0 },
  ambient: { src: "/audio/ambient-pad.mp3", loop: true, volume: 0 },
  heartbeat: { src: "/audio/heartbeat.mp3", loop: true, volume: 0 },
  rain: { src: "/audio/rain.mp3", loop: true, volume: 0 },
  swell: { src: "/audio/swell.mp3", loop: false, volume: 0 },
};

const howls = {};
let unlocked = false;
let masterMuted = false;

function getHowl(name) {
  if (howls[name]) return howls[name];
  const cfg = TRACKS[name];
  if (!cfg) return null;

  const howl = new Howl({
    src: [cfg.src],
    loop: cfg.loop,
    volume: 0,
    html5: true,
    onloaderror: () => {
      // Placeholder audio not present yet — fail silently.
      howl.__unavailable = true;
    },
    onplayerror: () => {
      howl.__unavailable = true;
    },
  });

  howls[name] = howl;
  return howl;
}

export function unlockAudio() {
  if (unlocked) return;
  unlocked = true;
  Howler.autoUnlock = true;
}

export function setMasterMuted(muted) {
  masterMuted = muted;
  Howler.mute(muted);
}

export function getMasterMuted() {
  return masterMuted;
}

export function playTrack(name, { volume = 0.4, fade = 1200 } = {}) {
  const howl = getHowl(name);
  if (!howl || howl.__unavailable) return;
  if (!howl.playing()) {
    howl.play();
    howl.fade(0, volume, fade);
  } else {
    howl.fade(howl.volume(), volume, fade);
  }
}

export function stopTrack(name, { fade = 800 } = {}) {
  const howl = howls[name];
  if (!howl || howl.__unavailable) return;
  if (howl.playing()) {
    howl.fade(howl.volume(), 0, fade);
    setTimeout(() => howl.stop(), fade + 50);
  }
}

export function setTrackVolume(name, volume, fade = 400) {
  const howl = howls[name];
  if (!howl || howl.__unavailable) return;
  howl.fade(howl.volume(), volume, fade);
}

export function playOneShot(name, { volume = 0.5 } = {}) {
  const howl = getHowl(name);
  if (!howl || howl.__unavailable) return;
  howl.volume(volume);
  howl.play();
}

export function stopAll(fade = 600) {
  Object.keys(howls).forEach((name) => stopTrack(name, { fade }));
}
