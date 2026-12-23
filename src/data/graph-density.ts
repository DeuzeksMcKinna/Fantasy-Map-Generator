// The Points slider: a density step, and the cell count each step stands for. The step is what is
// stored; the count is derived here and nowhere else. See docs/architecture/configuration.md
export const POINTS_BY_DENSITY: Record<number, number> = {
  1: 10000,
  2: 20000,
  3: 50000,
  4: 100000,
  5: 200000,
  6: 300000,
  7: 400000,
  8: 500000,
  9: 600000,
  10: 700000,
  11: 800000,
  12: 900000,
  13: 1000000
};

const DENSITY_STEPS = Object.keys(POINTS_BY_DENSITY).map(Number);
export const MIN_DENSITY = Math.min(...DENSITY_STEPS);
export const MAX_DENSITY = Math.max(...DENSITY_STEPS);
export const DEFAULT_DENSITY = 4;

export function getPointsNumber(density: number): number {
  return POINTS_BY_DENSITY[density] ?? POINTS_BY_DENSITY[DEFAULT_DENSITY];
}

/** green at the default density, amber above it, red where performance starts to suffer */
export const cellsDensityColor = (cells: number): string =>
  cells > 50000 ? "#b12117" : cells === 10000 ? "#053305" : "#dfdf12";
