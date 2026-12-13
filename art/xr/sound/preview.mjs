import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const sampleRate = 32_000;
const tau = 2 * Math.PI;
const profiles = new Map([
  ["achensee", { gustRate: 0.24, airGain: 0.038, waterGain: 0.048, waterRate: 0.61 }],
  ["inntal", { gustRate: 0.16, airGain: 0.024, waterGain: 0.055, waterRate: 0.13 }],
  ["zillertal", { gustRate: 0.38, airGain: 0.077, waterGain: 0.011, waterRate: 0.27 }],
]);

const lengths = new Map([
  ["demo", 9], ["atmosphere", 9], ["selection", 0.18], ["destination", 0.45],
  ["wasp-flight", 4.70], ["condor-rotor", 4.70], ["relay-radio", 0.70],
]);
const [region = "zillertal", output, clip = "demo", ...extra] = process.argv.slice(2);
const profile = profiles.get(region);
const duration = lengths.get(clip);
if (!profile || duration === undefined || extra.length) {
  console.error("Aufruf: node art/xr/sound/preview.mjs [zillertal|achensee|inntal] [ausgabe.wav] [klang]");
  console.error(`Klänge: ${[...lengths.keys()].join(", ")}`);
  process.exit(1);
}

const demo = clip === "demo";
const rotor = clip === "condor-rotor";
const target = resolve(output ?? `xr-audio-${region}${demo ? "" : "-" + clip}.wav`);
const frames = Math.round(sampleRate * duration);
const bytesPerFrame = 4; // two signed 16-bit samples
const wav = Buffer.alloc(44 + frames * bytesPerFrame);
wav.write("RIFF", 0);
wav.writeUInt32LE(wav.length - 8, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20); // linear PCM
wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(sampleRate, 24);
wav.writeUInt32LE(sampleRate * bytesPerFrame, 28);
wav.writeUInt16LE(bytesPerFrame, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(frames * bytesPerFrame, 40);

let seed = 0x715f183a;
function noise() {
  seed = (Math.imul(seed, 1_664_525) + 1_013_904_223) >>> 0;
  return seed / 0x8000_0000 - 1;
}

function lowPass(cutoff) {
  const weight = 1 - Math.exp(-tau * cutoff / sampleRate);
  let state = 0;
  return (input) => (state += weight * (input - state));
}

function smoothstep(value) {
  const x = Math.max(0, Math.min(1, value));
  return x * x * (3 - 2 * x);
}

function envelope(elapsed, length, attack, release) {
  return smoothstep(elapsed / attack) * smoothstep((length - elapsed) / release);
}

function tone(elapsed, length, frequency, gain, overtone) {
  if (elapsed < 0 || elapsed >= length) return 0;
  const phase = tau * frequency * elapsed;
  return gain * envelope(elapsed, length, 0.007, length * 0.86) *
    (Math.sin(phase) + overtone * Math.sin(2 * phase));
}

const windLow = lowPass(110);
const windHigh = lowPass(520);
const waterLow = lowPass(260);
const waterHigh = lowPass(1_480);
const radioLow = lowPass(680);
const radioHigh = lowPass(2_450);

let flightPhase = 0;
for (let frame = 0; frame < frames; frame++) {
  const time = frame / sampleRate;
  const white = noise();
  const waterNoise = noise();
  const gust = 0.62 + 0.38 * Math.sin(tau * profile.gustRate * time);
  const ripple = 0.75 + 0.25 * Math.sin(tau * profile.waterRate * time + 0.8);
  const air = (windHigh(white) - windLow(white)) * gust * profile.airGain;
  const water = (waterHigh(waterNoise) - waterLow(waterNoise)) * ripple * profile.waterGain;
  const atmosphere = demo || clip === "atmosphere" ? envelope(time, duration, 0.37, 0.85) : 0;

  const selection = tone(time - (demo ? 0.86 : 0.03), 0.085, 920, 0.27, 0.19);
  const confirm = tone(time - (demo ? 1.60 : 0.03), 0.115, 600, 0.25, 0.12) +
    tone(time - (demo ? 1.71 : 0.14), 0.19, 800, 0.23, 0.10);

  const elapsedFlight = time - (demo ? 2.20 : 0.13);
  const flightProgress = Math.max(0, Math.min(1, elapsedFlight / 4.30));
  flightPhase += tau * ((rotor ? 48 : 115) + (rotor ? 31 : 55) * Math.sin(Math.PI * flightProgress)) / sampleRate;
  const texture = rotor
    ? (0.62 + 0.38 * Math.sin(tau * 12 * elapsedFlight)) *
      (0.45 * Math.sin(flightPhase) + 0.32 * Math.sin(flightPhase * 3) + 0.23 * Math.sin(flightPhase * 7))
    : (0.84 + 0.16 * Math.sin(tau * 19 * elapsedFlight)) *
      (0.52 * Math.sin(flightPhase) + 0.34 * Math.sin(flightPhase * 2) + 0.14 * Math.sin(flightPhase * 4));
  const flight = demo || rotor || clip === "wasp-flight"
    ? 0.10 * envelope(elapsedFlight, 4.30, 0.90, 1.10) * texture : 0;

  const elapsedRadio = time - (demo ? 6.70 : 0.05);
  const squelch = (radioHigh(white) - radioLow(white)) * 0.46 *
    (envelope(elapsedRadio, 0.085, 0.004, 0.050) +
      envelope(elapsedRadio - 0.46, 0.055, 0.004, 0.035));
  const radio = squelch + tone(elapsedRadio - 0.09, 0.105, 1240, 0.15, 0.30) +
    tone(elapsedRadio - 0.25, 0.185, 740, 0.20, 0.24);

  const cues = demo ? selection + confirm + radio
    : (clip === "selection" ? selection : 0) +
      (clip === "destination" ? confirm : 0) + (clip === "relay-radio" ? radio : 0);
  const pan = -0.55 + 1.1 * flightProgress;
  const left = cues + flight * (0.71 - 0.44 * pan) + atmosphere * (0.9 * air + 0.53 * water);
  const right = cues + flight * (0.71 + 0.44 * pan) + atmosphere * (0.56 * air + 0.85 * water);

  const offset = 44 + frame * bytesPerFrame;
  wav.writeInt16LE(Math.round(left * 32_767), offset);
  wav.writeInt16LE(Math.round(right * 32_767), offset + 2);
}

writeFileSync(target, wav);
console.log(`${region}/${clip}: ${duration} s · Stereo-PCM · ${sampleRate} Hz · ${target}`);
