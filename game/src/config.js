// Harbour Lights: Spot the Difference — every tuning number, colour and layout
// constant in one place. The playfield is a fixed 1280x720 logical area; the
// renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The two picture panels: left is the original, right is the changed one.
 *  Panel-local coordinates (0..600, 0..480) are shared by both panels, so a
 *  difference sits at the same spot in each picture. */
export const PANEL = { x: 20, y: 84, width: 600, height: 480, gap: 40 };
export const PANEL_RIGHT_X = PANEL.x + PANEL.width + PANEL.gap; // 660

/** Header band (title, timer, score, counter) and footer band (hints, messages). */
export const HEADER = { height: 64 };
export const FOOTER = { y: 580, height: 120 };

/** Seconds of play per level before time runs out. */
export const LEVEL_SECONDS = 180;

/** Points: a find, a wrong click, a hint, and each second left on a clear. */
export const SCORE = { find: 100, wrong: -25, hint: -50, timeBonus: 10 };

/** How many wrong clicks a level tolerates before a gentle nudge appears. */
export const MISTAKE_NUDGE = 3;

/** How long a hint circle stays visible, in seconds. */
export const HINT_SECONDS = 2;

/** How long a wrong-click cross flashes, in seconds. */
export const WRONG_FLASH_SECONDS = 0.5;

/** Level names and their accent colours, in play order. */
export const LEVELS = [
  { name: 'Dawn Harbour', sub: 'Level 1 · 7 differences', accent: '#f2a35e', sky: '#f6d9a8' },
  { name: 'Snow Market Street', sub: 'Level 2 · 7 differences', accent: '#7fb7e8', sky: '#dfe9f2' },
  { name: 'Firefly Garden at Night', sub: 'Level 3 · 7 differences', accent: '#8fd07a', sky: '#1d2b45' },
];

export const PALETTE = {
  backdrop: '#141821',
  header: '#1d2330',
  panelFrame: '#3a4356',
  text: '#f2f0e8',
  muted: '#9aa3b2',
  found: '#e5484d',
  hintRing: '#ffd166',
  footer: '#1d2330',
  button: '#2c3547',
  buttonText: '#f2f0e8',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'harbour-lights.best';
