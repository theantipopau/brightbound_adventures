// "Try a question" on the home page. The questions are original.
const QUESTIONS = {
  3: { q: 'Mia has 24 stickers. She shares them equally between 4 friends. How many does each friend get?', a: ['4', '6', '8', '20'], right: 1, why: '4 groups of 6 make 24, so each friend gets 6.' },
  5: { q: 'Which sentence uses an apostrophe correctly?', a: ['The dogs\u2019 tail wagged.', 'The dog\u2019s wagged their tails.', 'The dog\u2019s tail wagged.', 'The dogs tail\u2019s wagged.'], right: 2, why: 'One dog owns the tail, so the apostrophe goes before the s.' },
  7: { q: 'A $60 jumper is 25% off. What is the sale price?', a: ['$35', '$40', '$45', '$55'], right: 2, why: 'A quarter of $60 is $15. $60 take away $15 is $45.' },
  9: { q: 'Solve 3x \u2212 7 = 11.', a: ['x = 4', 'x = 6', 'x = 12', 'x = 18'], right: 1, why: 'Add 7 to both sides to get 3x = 18, then divide by 3.' },
};

const quiz = document.querySelector('.quiz');
if (quiz) {
  const answers = quiz.querySelector('.answers'), note = quiz.querySelector('[role="status"]');
  const levels = [...quiz.querySelectorAll('.levels button')];
  const show = (year) => {
    const { q, a, right, why } = QUESTIONS[year];
    levels.forEach((b) => b.setAttribute('aria-pressed', String(b.value === year)));
    quiz.querySelector('h3').textContent = q;
    note.textContent = '';
    answers.replaceChildren(...a.map((text, i) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', textContent: text });
      b.onclick = () => {
        b.className = i === right ? 'yes' : 'no';
        b.disabled = true;
        note.textContent = i === right ? `Yes! ${why}` : 'Not that one. Have another go.';
        if (i === right) [...answers.children].forEach((x) => { x.disabled = true; });
      };
      return b;
    }));
  };
  levels.forEach((b) => { b.onclick = () => show(b.value); });
  show('3');
}
