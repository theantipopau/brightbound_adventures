// On its own so the world can ask without fetching the sky path.
/** Can this question stand on blocks? Long ones, and those with a text, a picture or their own controls, are asked on the panel. */
export function fits(q) {
  const kind = q.way?.kind ?? 'choose';
  return ['choose', 'type', 'coins', 'clock', 'spell', 'array', 'scales'].includes(kind) && !q.way?.picture && !q.way?.chart && !q.question.includes('\n\n') && q.question.length <= 130
    && q.options.length <= 4 && q.options.every((o) => o.length <= 20 && o.split(/[\s-]/).every((w) => w.length <= 10));
}
