export const initialsOf = (name: string, max = 2) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, max)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('') || '?';
