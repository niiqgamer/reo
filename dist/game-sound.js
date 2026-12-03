"use strict";

// Each clip has its own gain so frequent cues stay below attacks and rewards.
const soundCues = {
  ui: ["ui.ogg", .27],
  confirm: ["confirm.ogg", .38],
  deny: ["deny.ogg", .35],
  lock: ["lock.ogg", .33],
  "step-town-a": ["step-town-a.ogg", .23],
  "step-town-b": ["step-town-b.ogg", .23],
  "step-field-a": ["step-field-a.ogg", .25],
  "step-field-b": ["step-field-b.ogg", .25],
  "attack-melee": ["attack-melee.ogg", .45],
  "attack-ranged": ["attack-ranged.ogg", .30],
  "attack-magic": ["attack-magic.ogg", .33],
  hit: ["hit.ogg", .44],
  hurt: ["hurt.ogg", .48],
  critical: ["critical.ogg", .57],
  overload: ["overload.ogg", .62],
  miss: ["miss.ogg", .30],
  dummy: ["dummy.ogg", .39],
  status: ["status.ogg", .36],
  "elite-alert": ["elite-alert.wav", .31],
  "defeat-monster": ["defeat-monster.ogg", .48],
  "defeat-jelly": ["defeat-jelly.ogg", .40],
  "defeat-player": ["defeat-player.ogg", .55],
  coins: ["coins.ogg", .31],
  loot: ["loot.mp3", .32],
  "base-level": ["base-level.mp3", .46],
  "job-level": ["job-level.mp3", .46],
  warp: ["warp.ogg", .52],
  scan: ["scan.ogg", .40],
  flare: ["flare.ogg", .39],
  shield: ["shield.ogg", .34],
  sprint: ["sprint.ogg", .34],
  equip: ["equip.ogg", .44],
  unequip: ["unequip.ogg", .37],
  "field-wind": ["field-wind.ogg", .13],
};
const soundPlayers = new Map();
let soundVolume = .65;
let fieldWindEnabled = false;

function soundPlayer(cue) {
  if (!soundPlayers.has(cue)) {
    const [filename, gain] = soundCues[cue];
    const audio = new Audio("audio/" + filename);
    audio.volume = soundVolume * gain;
    soundPlayers.set(cue, audio);
  }
  return soundPlayers.get(cue);
}

// Cues drawn with Web Audio instead of a file. "pickup" is the three-note sparkle chosen for picking up ground items.
const synthCues = {
  pickup: { gain: .16, notes: [[0, 1047], [.05, 1319], [.1, 1568]], length: .18 },
};
let synthContext = null;

function playSynth({ gain, notes, length }) {
  synthContext ??= new AudioContext();
  const audio = synthContext;
  if (audio.state === "suspended") audio.resume().catch(() => {});
  for (const [delay, frequency] of notes) {
    const start = audio.currentTime + delay;
    const oscillator = audio.createOscillator();
    const envelope = audio.createGain();
    oscillator.frequency.setValueAtTime(frequency, start);
    envelope.gain.setValueAtTime(.0001, start);
    envelope.gain.exponentialRampToValueAtTime(gain * soundVolume, start + .01);
    envelope.gain.exponentialRampToValueAtTime(.0001, start + length);
    oscillator.connect(envelope).connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + length + .02);
  }
}

function playSfx(cue) {
  if (soundVolume && !document.hidden && Object.hasOwn(synthCues, cue)) return playSynth(synthCues[cue]);
  if (!soundVolume || document.hidden || !Object.hasOwn(soundCues, cue)) return;
  const audio = soundPlayer(cue);
  if (!audio.paused) {
    if (audio.currentTime < .085) return;
    audio.currentTime = 0;
  }
  // Browsers can block ambient or combat cues until the player interacts.
  audio.play().catch(() => {});
}

function syncFieldWind() {
  if (!fieldWindEnabled || !soundVolume || document.hidden) {
    soundPlayers.get("field-wind")?.pause();
    return;
  }
  const audio = soundPlayer("field-wind");
  audio.loop = true;
  if (audio.paused) audio.play().catch(() => {});
}

function setFieldWind(enabled) {
  fieldWindEnabled = enabled;
  syncFieldWind();
}

function setSfxVolume(volume) {
  soundVolume = volume;
  for (const [cue, audio] of soundPlayers) {
    audio.volume = volume * soundCues[cue][1];
    if (!volume) audio.pause();
  }
  syncFieldWind();
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    for (const audio of soundPlayers.values()) audio.pause();
  }
  syncFieldWind();
});
document.addEventListener("pointerup", syncFieldWind);
document.addEventListener("keydown", syncFieldWind);

const soundInterface = "#launcher, #game";
const sfxActionButtons = [
  ".skill-slot:not(.is-empty)[aria-expanded='false']", "#sit-toggle", "#equipment-add-item",
  ".equipment-bag-item", "[data-equipment-slot]", "#archetype-form [type='submit']",
  "#stat-form [type='submit']", "#chat-form [type='submit']",
].join(", ");

document.addEventListener("click", event => {
  const control = event.target.closest?.("button, input[type='checkbox'], input[type='radio']");
  if (!control?.closest(soundInterface) || control.disabled || event.defaultPrevented) return;
  // These controls play the cue for the action that succeeds.
  if (!control.matches(sfxActionButtons)) playSfx("ui");
});
document.addEventListener("change", event => {
  if (event.target.matches?.("select") && event.target.closest(soundInterface)) playSfx("ui");
});
