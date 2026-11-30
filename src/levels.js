export const LEVELS = Array.from({ length: 15 }, (_, i) => {
  const level = i + 1;
  return {
    level,
    hold: level === 1 ? 0 : 600 + 400 * (level - 2),
    daily: 400 + 150 * (level - 1),
  };
});

export const levelForHolding = (holding) => {
  let current = LEVELS[0];
  for (const l of LEVELS) if (holding >= l.hold) current = l;
  return current;
};
