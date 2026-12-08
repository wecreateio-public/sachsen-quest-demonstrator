import { Injectable, signal } from '@angular/core';

import type { Settings } from './state';

const RATES: Record<Settings['tempo'], number> = { ruhig: 0.8, normal: 1, zuegig: 1.2 };

/** A German voice that runs on the device; network voices would send the text away and fail offline. */
export function pickVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  return voices.find((v) => v.lang.toLowerCase().startsWith('de') && v.localService) ?? null;
}

@Injectable({ providedIn: 'root' })
export class Speech {
  private readonly synth: SpeechSynthesis | null = globalThis.speechSynthesis ?? null;
  readonly voice = signal<SpeechSynthesisVoice | null>(null);

  constructor() {
    const synth = this.synth;
    if (synth == null) return;
    const update = () => this.voice.set(pickVoice(synth.getVoices()));
    update();
    synth.addEventListener('voiceschanged', update);
  }

  speak(text: string, tempo: Settings['tempo']) {
    const voice = this.voice();
    if (this.synth == null || voice == null) return;
    this.synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = RATES[tempo];
    this.synth.speak(utterance);
  }

  stop() {
    this.synth?.cancel();
  }
}
