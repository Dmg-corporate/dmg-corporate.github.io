const WORDS_PER_MINUTE = 200;
const CODE_LINES_PER_MINUTE = 20;

/** Temps de lecture en minutes : prose / 200 mots par minute + 1 minute par 20 lignes de code (minimum 1). */
export function readingTime(markdown: string): number {
  let codeLines = 0;
  const prose = markdown.replace(/```[\s\S]*?```/g, (block) => {
    codeLines += Math.max(0, block.split('\n').length - 2);
    return ' ';
  });
  const words = prose.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE + codeLines / CODE_LINES_PER_MINUTE));
}
