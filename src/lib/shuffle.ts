/**
 * Returns a shuffled copy using Fisher–Yates.
 * (`sort(() => Math.random() - 0.5)` is biased and leaves some orders far likelier than others.)
 */
export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
