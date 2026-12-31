// Spelled out up to ten, digits beyond.
const WORDS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];

/**
 * "six spécialités", "une spécialité", "12 praticiens".
 * `plural` defaults to the singular followed by an "s".
 */
export function spelledCount(
  count: number,
  singular: string,
  { feminine = false, plural = `${singular}s`, capitalize = false } = {},
): string {
  const word = count === 1 && feminine ? 'une' : (WORDS[count] ?? String(count));
  const text = `${word} ${count > 1 ? plural : singular}`;
  return capitalize ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}
