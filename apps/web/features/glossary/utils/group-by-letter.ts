export function groupByLetter<T>(items: T[], name: (item: T) => string): [letter: string, items: T[]][] {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const letter = name(item)[0].toUpperCase();
    groups.set(letter, [...(groups.get(letter) ?? []), item]);
  }
  return [...groups].sort(([a], [b]) => a.localeCompare(b));
}
