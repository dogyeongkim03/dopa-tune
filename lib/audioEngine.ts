import type { SoundType } from "@/types";

let audioContext: AudioContext | null = null;
let gainNode: GainNode | null = null;
let sourceNode: AudioBufferSourceNode | null = null;

type AudioContextConstructor = typeof AudioContext;
type WindowWithWebAudio = Window & {
  AudioContext?: AudioContextConstructor;
  webkitAudioContext?: AudioContextConstructor;
};

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") {
    return null;
  }

  const browserWindow = window as WindowWithWebAudio;
  const AudioContextClass =
    browserWindow.AudioContext || browserWindow.webkitAudioContext;

  if (!AudioContextClass) {
    return null;
  }

  audioContext = new AudioContextClass();
  return audioContext;
}

function clampVolume(volume: number): number {
  return Math.min(1, Math.max(0, volume));
}

function getNoiseMode(type: SoundType): "white" | "brown" {
  if (
    type === "brown_noise" ||
    type === "rain" ||
    type === "forest" ||
    type === "ambient_pad"
  ) {
    return "brown";
  }

  return "white";
}

function createNoiseBuffer(
  context: AudioContext,
  type: SoundType,
): AudioBuffer {
  const durationSeconds = 2;
  const sampleRate = context.sampleRate;
  const frameCount = sampleRate * durationSeconds;
  const buffer = context.createBuffer(1, frameCount, sampleRate);
  const output = buffer.getChannelData(0);
  const mode = getNoiseMode(type);
  let lastOut = 0;

  for (let i = 0; i < frameCount; i += 1) {
    const white = Math.random() * 2 - 1;

    if (mode === "brown") {
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5;
    } else {
      output[i] = white * 0.75;
    }
  }

  return buffer;
}

export function startNoise(type: SoundType, volume = 0.45): void {
  stopNoise();

  const context = getAudioContext();

  if (!context) {
    return;
  }

  const nextGainNode = context.createGain();
  const nextSourceNode = context.createBufferSource();

  nextGainNode.gain.value = clampVolume(volume);
  nextSourceNode.buffer = createNoiseBuffer(context, type);
  nextSourceNode.loop = true;
  nextSourceNode.connect(nextGainNode);
  nextGainNode.connect(context.destination);
  nextSourceNode.start();

  gainNode = nextGainNode;
  sourceNode = nextSourceNode;
}

export function stopNoise(): void {
  if (sourceNode) {
    try {
      sourceNode.stop();
      sourceNode.disconnect();
    } catch {
      // Source nodes can only stop once. Ignore repeated cleanup.
    }
  }

  if (gainNode) {
    try {
      gainNode.disconnect();
    } catch {
      // Ignore cleanup errors from already disconnected nodes.
    }
  }

  if (audioContext) {
    void audioContext.close().catch(() => undefined);
  }

  sourceNode = null;
  gainNode = null;
  audioContext = null;
}

export function setNoiseVolume(volume: number): void {
  if (!gainNode) {
    return;
  }

  gainNode.gain.value = clampVolume(volume);
}
