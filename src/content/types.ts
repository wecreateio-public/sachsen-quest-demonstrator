/** A UI text in its standard variant and its Einfache Sprache variant. */
export type Text = { text: string; simple: string };

export type PlaceId = 'fichtelberg' | 'goeltzschtal' | 'meissen';
export type ItemId = 'schwibbogen' | 'ziegelbogen' | 'elbwelle';
export type MinigameType = 'memory' | 'estimate' | 'dilemma';
export type PictogramId =
  | 'berg'
  | 'fichte'
  | 'schlaegel'
  | 'schwibbogen'
  | 'schneeflocke'
  | 'seilbahn'
  | 'ziegelbogen'
  | 'elbwelle';

/** Flat SVG shapes in a 64 x 64 viewBox: `paths` in the text color, `accent` in the accent color. */
export type Pictogram = { alt: Text; paths: string[]; accent: string[] };

export type Item = { id: ItemId; name: string; pictogram: PictogramId };

export type DilemmaOption = { title: Text; pro: Text; contra: Text; consequence: Text };

export type Minigame =
  | { type: 'memory'; title: Text; instructions: Text; cards: PictogramId[] }
  | { type: 'estimate'; title: Text; hint: Text; answer: number; min: number; max: number }
  | { type: 'dilemma'; title: Text; situation: Text; options: DilemmaOption[] };

export type Place = {
  id: PlaceId;
  name: string;
  lon: number;
  lat: number;
  intro: Text;
  item: ItemId;
  minigame: Minigame;
};
