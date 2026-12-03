"use strict";

const bgmFiles = {
  login: "signal-frontier-login.mp3",
  [town.id]: "signal-frontier-gadolinium.mp3",
  [field.id]: "dustbound-caravan-field-01.mp3",
  // Path to The Great shares the Field 01 music until it has its own.
  [greatPath.id]: "dustbound-caravan-field-01.mp3",
};
const bgmFadeDuration = 650;
let bgmVolume = .4;
let bgmScene = null;
let bgmCurrent = null;
let bgmOutgoing = null;
let bgmFadeFrame = 0;

function setBgmGain(track, gain) {
  track.gain = gain;
  track.audio.volume = bgmVolume * gain;
}

function stopBgmFade() {
  cancelAnimationFrame(bgmFadeFrame);
  bgmFadeFrame = 0;
  bgmOutgoing?.audio.pause();
  bgmOutgoing = null;
}

function crossfadeBgm(current) {
  const outgoing = bgmOutgoing;
  if (!outgoing) return;
  const startingGain = outgoing.gain;
  const start = performance.now();
  function fade(now) {
    const blend = Math.min(1, Math.max(0, (now - start) / bgmFadeDuration));
    setBgmGain(current, blend);
    setBgmGain(outgoing, startingGain * (1 - blend));
    if (blend < 1) bgmFadeFrame = requestAnimationFrame(fade);
    else stopBgmFade();
  }
  bgmFadeFrame = requestAnimationFrame(fade);
}

function syncBgm() {
  if (!bgmScene || !bgmVolume || document.hidden) {
    stopBgmFade();
    bgmCurrent?.audio.pause();
    return;
  }
  if (bgmCurrent?.scene !== bgmScene) {
    stopBgmFade();
    if (bgmCurrent && !bgmCurrent.audio.paused) bgmOutgoing = bgmCurrent;
    const audio = new Audio("audio/music/" + bgmFiles[bgmScene]);
    audio.loop = true;
    bgmCurrent = { scene: bgmScene, audio, gain: 0 };
  }
  const current = bgmCurrent;
  if (!current.audio.paused) return;
  setBgmGain(current, bgmOutgoing ? 0 : 1);
  // A restored tab can reach this before the browser allows playback.
  current.audio.play().then(() => {
    if (bgmCurrent === current && bgmVolume && !document.hidden) crossfadeBgm(current);
  }).catch(() => {});
}

function setBgmScene(scene) {
  if (scene === bgmScene) return;
  bgmScene = scene;
  syncBgm();
}

function setBgmVolume(volume) {
  bgmVolume = volume;
  if (bgmCurrent) setBgmGain(bgmCurrent, bgmCurrent.gain);
  if (bgmOutgoing) setBgmGain(bgmOutgoing, bgmOutgoing.gain);
  syncBgm();
}

document.addEventListener("visibilitychange", syncBgm);
document.addEventListener("pointerup", syncBgm);
document.addEventListener("keydown", syncBgm);
