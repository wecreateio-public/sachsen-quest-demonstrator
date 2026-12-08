import { feedback, parseEstimate } from './estimate';

it('maps a deviation to its feedback band, edges included', () => {
  expect([24, 20, 40, 10].map((v) => feedback(v, 26))).toEqual(['veryClose', 'close', 'tooHigh', 'tooLow']);
  expect([28, 33, 34].map((v) => feedback(v, 26))).toEqual(['veryClose', 'close', 'tooHigh']);
});

it('accepts only whole numbers within the range', () => {
  expect(['26', ' 1 ', '50'].map((v) => parseEstimate(v, 1, 50))).toEqual([26, 1, 50]);
  expect(['', '2.5', '0', '51', 'zwei'].map((v) => parseEstimate(v, 1, 50))).toEqual([
    null,
    null,
    null,
    null,
    null,
  ]);
});
