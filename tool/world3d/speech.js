// What shape a mouth makes for each letter, and how long it takes to say.
// [open, wide]
const LETTER = {
  a: [1, .95], e: [.55, 1.1], i: [.5, 1.1], o: [.95, .62], u: [.6, .55], y: [.45, 1.05], w: [.35, .5], q: [.35, .5],
  m: [0, .95], b: [0, .95], p: [0, .95], f: [.14, 1], v: [.14, 1], l: [.4, .9], r: [.35, .75], ' ': [.12, .95],
};
const STOP = /[.,!?;:\n"()]/;
export const shapeOf = (letter) => LETTER[letter?.toLowerCase()] ?? (!letter || STOP.test(letter) ? [0, 1] : [.28, .95]);
/** Seconds a letter takes to say: a breath after a sentence, less after a comma. */
export const beat = (letter) => (/[.!?]/.test(letter) ? .3 : /[,;:\n]/.test(letter) ? .16 : .042);

/** Someone saying [text]. [each] hears how many letters have been said. */
export class Speech {
  constructor(text, each) { Object.assign(this, { text, each, at: 0, wait: 0, aloud: false }); }
  get done() { return this.at >= this.text.length; }
  step(dt) {
    const c = this.clip;
    if (c) for (const now = c.now(); this.at < c.to && c.spent <= now;) c.spent += beat(this.text[this.at++]) * c.rate;
    else {
      this.wait -= dt;
      while (this.wait <= 0 && !this.done) this.wait += beat(this.text[this.at++]) * (this.aloud ? 1.65 : 1);
    }
    this.each?.(this.at);
    return shapeOf(this.text[this.at - 1]);
  }
  /** Waits, lips closed, for a recording to start. */
  hold() { this.aloud = true; this.clip = { to: 0, now: () => -1, spent: 0, rate: 1 }; }
  /** Keeps to a recording: letters [from] to [to] take [seconds], and [now] says how far in it is. */
  follow(now, from, to, seconds) {
    let sum = 0;
    for (let i = from; i < to; i++) sum += beat(this.text[i]);
    this.at = from;
    this.clip = { to, now, spent: 0, rate: seconds / sum };
  }
  /** Goes on without a recording. */
  release() { this.aloud = false; this.clip = null; }
  /** Shows all the words. Somebody who is being heard keeps talking. */
  finish() { this.each?.(this.text.length); this.each = null; if (!this.clip) this.at = this.text.length; }
}
