import { TestBed } from '@angular/core/testing';

import { pickVoice, Speech } from './speech';

const voice = (lang: string, localService: boolean) =>
  ({ lang, localService, name: lang }) as SpeechSynthesisVoice;

class FakeSynth extends EventTarget {
  voices: SpeechSynthesisVoice[] = [];
  spoken: SpeechSynthesisUtterance[] = [];
  cancelled = 0;
  getVoices = () => this.voices;
  speak = (u: SpeechSynthesisUtterance) => this.spoken.push(u);
  cancel = () => this.cancelled++;
}

class FakeUtterance {
  voice: SpeechSynthesisVoice | null = null;
  lang = '';
  rate = 1;
  constructor(readonly text: string) {}
}

let synth: FakeSynth;
beforeEach(() => {
  synth = new FakeSynth();
  vi.stubGlobal('speechSynthesis', synth);
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
});
afterEach(() => vi.unstubAllGlobals());

it('picks only a German voice that runs on the device', () => {
  expect(pickVoice([voice('de-DE', false), voice('en-US', true)])).toBeNull();
  expect(pickVoice([voice('de-DE', false), voice('de-AT', true)])?.lang).toBe('de-AT');
});

it('speaks with the German voice at the rate of the tempo', () => {
  synth.voices = [voice('de-DE', true)];
  const speech = TestBed.inject(Speech);
  speech.speak('Hallo', 'ruhig');
  expect(synth.spoken[0]).toMatchObject({ text: 'Hallo', rate: 0.8, lang: 'de-DE', voice: synth.voices[0] });
});

it('re-checks the voices when the list changes', () => {
  const speech = TestBed.inject(Speech);
  expect(speech.voice()).toBeNull();
  synth.voices = [voice('de-DE', true)];
  synth.dispatchEvent(new Event('voiceschanged'));
  expect(speech.voice()?.lang).toBe('de-DE');
});
