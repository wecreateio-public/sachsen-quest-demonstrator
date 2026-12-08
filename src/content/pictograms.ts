import type { Pictogram, PictogramId } from './types';

export const pictograms: Record<PictogramId, Pictogram> = {
  berg: {
    alt: { text: 'Berg', simple: 'Berg' },
    paths: ['M4 56 L24 16 L34 34 L42 24 L60 56 Z'],
    accent: ['M24 16 L30 28 L25 25 L18 28 Z'],
  },
  fichte: {
    alt: { text: 'Fichte', simple: 'Fichte (Baum)' },
    paths: ['M32 4 L46 22 H38 L50 38 H40 L54 54 H10 L24 38 H14 L26 22 H18 Z'],
    accent: ['M28 54 H36 V62 H28 Z'],
  },
  schlaegel: {
    alt: { text: 'Schlägel und Eisen', simple: 'Schlägel und Eisen (Werkzeug)' },
    paths: ['M12 48 L16 52 L50 18 L46 14 Z', 'M52 48 L48 52 L14 18 L18 14 Z'],
    accent: ['M40 6 L58 24 L52 30 L34 12 Z', 'M6 24 L24 6 L28 10 L10 28 Z'],
  },
  schwibbogen: {
    alt: { text: 'Schwibbogen', simple: 'Schwibbogen (Lichterbogen)' },
    paths: ['M6 56 V42 A26 26 0 0 1 58 42 V56 H50 V42 A18 18 0 0 0 14 42 V56 Z', 'M2 56 H62 V61 H2 Z'],
    accent: [
      'M7 20 H11 V28 H7 Z',
      'M17 11 H21 V19 H17 Z',
      'M30 7 H34 V15 H30 Z',
      'M43 11 H47 V19 H43 Z',
      'M53 20 H57 V28 H53 Z',
    ],
  },
  schneeflocke: {
    alt: { text: 'Schneeflocke', simple: 'Schneeflocke' },
    paths: [
      'M30 4 H34 V60 H30 Z',
      'M8.75 16.27 L57.25 44.27 L55.25 47.73 L6.75 19.73 Z',
      'M8.75 47.73 L57.25 19.73 L55.25 16.27 L6.75 44.27 Z',
    ],
    accent: ['M26 32 A6 6 0 1 0 38 32 A6 6 0 1 0 26 32 Z'],
  },
  seilbahn: {
    alt: { text: 'Seilbahn', simple: 'Seilbahn' },
    paths: [
      'M2 14 L62 6 V9 L2 17 Z',
      'M31 11 H33 V22 H31 Z',
      'M16 22 H48 Q52 22 52 26 V50 Q52 54 48 54 H16 Q12 54 12 50 V26 Q12 22 16 22 Z',
    ],
    accent: ['M17 27 H30 V38 H17 Z', 'M34 27 H47 V38 H34 Z'],
  },
  ziegelbogen: {
    alt: { text: 'Ziegelbogen einer Brücke', simple: 'Bogen aus Ziegeln' },
    paths: [
      'M2 16 H62 V60 H56 V38 A6 6 0 0 0 44 38 V60 H38 V38 A6 6 0 0 0 26 38 V60 H20 V38 A6 6 0 0 0 8 38 V60 H2 Z',
    ],
    accent: ['M10 6 H34 V14 H10 Z', 'M36 9 H44 V14 H36 Z'],
  },
  elbwelle: {
    alt: { text: 'Welle der Elbe', simple: 'Welle im Fluss' },
    paths: ['M2 28 Q12 18 22 28 T42 28 T62 28 V36 Q52 26 42 36 T22 36 T2 36 Z'],
    accent: ['M2 44 Q12 34 22 44 T42 44 T62 44 V52 Q52 42 42 52 T22 52 T2 52 Z'],
  },
};
