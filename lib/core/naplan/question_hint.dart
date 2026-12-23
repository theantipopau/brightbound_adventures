// A hint that fits the question itself. The first pattern found in the words
// wins, so the narrow ones come first. Number questions and word questions have
// their own lists, because "mean" and "round" are different things in each.

List<(RegExp, String)> _patterns(List<(String, String)> list) =>
    [for (final (p, hint) in list) (RegExp(p, dotAll: true), hint)];

final _numbers = _patterns(const [
  // Numbers
  (r'dice', 'A dice has the numbers 1 to 6. Count the ones you want.'),
  (r'size of a right angle', 'Four of them make a full turn of 360°.'),
  (
    r'size of an angle on a straight line',
    'It is the same as two right angles.'
  ),
  (r'lines cross', 'Angles straight across from each other match.'),
  (r'[ap]m in Sydney', 'Behind means earlier. Ahead means later.'),
  (r'another way to say', 'Picture the hands on a clock.'),
  (r'of May is', 'One week later is the same day.'),
  (r'flash', 'Say each times table and listen for a number in both.'),
  (r'diagonal', 'Use the squares of the two sides you know.'),
  (r'litres in \d+ minutes', 'Find how much it is in one minute first.'),
  (
    r'groups of \d+\. How many \w+ are in',
    'Count up in equal jumps, one jump for each group.'
  ),
  (r'price .* then', 'Work out the first new price before the second one.'),
  (r'in the ratio', 'Add up the parts first. What is one part worth?'),
  (r'must it buy', 'Everyone needs one, even the ones left over.'),
  (r'\bmode\b', 'Which one is there the most of?'),
  (r'will not', 'All the chances together make 100%.'),
  (
    r'outfits|different results',
    'Count the ways for the first one, then multiply.'
  ),
  (r'L-shape', 'Cut it into two rectangles.'),
  (r'pond', 'Find the whole lawn, then take the pond away.'),
  (r'area of a circle', 'Multiply the radius by itself, then by π.'),
  (r'reflected in the', 'A mirror line changes only one of the two numbers.'),
  (r'gradient', 'How far does the line go up for each step across?'),
  (r'[²³]\?$', 'The small number says how many times to use the big one.'),
  (r'average speed', 'Speed is the distance shared by the number of hours.'),
  (r'estimate of \d', 'Round each number first.'),
  (r'^A number line', _oneStep),
  (r'square root|√', 'Which number times itself makes this?'),
  (r'in order, (smallest|largest)', 'Compare the biggest place first.'),
  (r'\beven\b', 'Even numbers can be shared into two equal groups.'),
  (r'\bodd\b', 'Odd numbers leave one over when you share them by two.'),
  (
    r'product of its prime',
    'Divide by 2 for as long as you can, then try 3, then 5.'
  ),
  (r'scientific notation', 'Move the point until one digit is in front of it.'),
  (
    r'[ˣ⁰¹²³⁴-⁹]\)? ?[×÷].*[⁰¹²³⁴-⁹]',
    'Multiplying adds the small numbers. Dividing takes them away.'
  ),
  (r'prime', 'Can you divide it by 2, 3, 5 or 7 with nothing left over?'),
  (r'factor', 'A factor divides the number with nothing left over.'),
  (r'multiple', 'Say each times table and listen for a number in both.'),
  (r'nearest|[Rr]ound \d', 'Look at the digit just to the right.'),
  (r'Which (day|month)', 'Say them in order until you reach the one you need.'),
  (r'just after', 'Count on by one.'),
  (r'just before', 'Count back by one.'),
  (r'Count by', 'Add the same amount each time.'),
  // Time
  (r'fill .* minutes. How many taps', 'Half the time needs twice as many.'),
  (r'pumps', 'Work out how long the job would take with one pump.'),
  (r'\d (?:[ap]m)|o.clock|:\d\d', _clock),
  (
    r'How many (months|days|hours|minutes|weeks) (are in|do \d)',
    'Picture a calendar or a clock.'
  ),
  (r'km/h', 'Start with how far it goes in one hour.'),
  // Money and rates
  (r'saves \$\d+ each week', 'First find what is saved in all the weeks.'),
  (r'(discount|% off)', 'Work out what part of the full price is paid.'),
  (r'interest', 'Find one year of interest first.'),
  (r'At the same price', 'Find what one costs first.'),
  (r'How much change', 'Add up what was spent, then count up to the note.'),
  (r'lunch for .* drink', 'Add the dollars, then add the cents.'),
  (r'% of', 'Start with 10% or 50%, which are easy to find.'),
  // Algebra
  (
    r'\bSolve\b|What is x\?',
    'Do the same thing to both sides until x is alone.'
  ),
  (r'Simplify|same as \(', 'Put the letters together, then the numbers.'),
  (r'Expand', 'Multiply each part in one bracket by each part in the other.'),
  (r'greatest whole number x', 'Solve it as if it said "equals", then check.'),
  (r'(If|when) x =', 'Put the number in place of x, then work it out.'),
  (r'Two numbers add', 'Take the extra away first, then halve what is left.'),
  // Shape and measurement
  (r'[Pp]erimeter|all the way around', 'Add up every side.'),
  (r'volume', 'Work out one layer, then count the layers.'),
  (r'triangle.*\barea\b', 'A triangle is half of the rectangle around it.'),
  (r'\barea\b', 'Count the squares: rows times how many in each row.'),
  (
    r'−\d|colder',
    'Picture a number line. Adding goes right. Taking away goes left.'
  ),
  (
    r'ladder|right-angled triangle',
    'Use the squares of the two sides you know.'
  ),
  (
    r'(angles? of a triangle|isosceles)',
    'The angles in a triangle add to 180°.'
  ),
  (r'straight line', 'The angles on a straight line add to 180°.'),
  (r'make a right angle', 'A right angle is 90°, like the corner of a page.'),
  (
    r'turn(s|ed)? (right|left)|quarter turn|half turn|90° |180° |270° ',
    'Point with your finger, then turn it.'
  ),
  (r'letters across|\(\d, \d\)', 'Go left or right first, then up or down.'),
  (r'scale', 'Start with what 1 cm stands for.'),
  (
    r'heavy|lightest|longest|holds the most|Which would you use',
    'Picture the real things side by side.'
  ),
  (
    r'How many \w+ (is|are in) [\d.]+ (k?m|cm|mm|k?g|m?L|\w*metres|\w*grams|\w*litres)\b',
    'Think about how many of the small unit make one big unit.'
  ),
  // Data and chance
  (r'(most|least|highest|lowest)\?$', 'Compare all the numbers in the list.'),
  (r'How many more', 'Find both numbers, then count up from the smaller one.'),
  (r'median', 'Put the numbers in order, then find the middle.'),
  (r'\bmean\b|average', 'Add them all up, then share by how many there are.'),
  (r'\brange\b', 'Take the smallest from the largest.'),
  (
    r'each have altogether',
    'Count up in equal jumps, one jump for each group.'
  ),
  (r'altogether', 'Put all the parts together.'),
  (r'impossible', 'Impossible means it can never happen.'),
  (r'certain\?', 'Certain means it must happen.'),
  (
    r'chance that they do',
    'Those who do both are counted in each group. Count them once.'
  ),
  (
    r'chance that .* About how many',
    'Multiply the chance by how many there are.'
  ),
  (r'ends of a prism', 'Picture the two ends. Then join their corners.'),
  (r'make a straight line', 'The angles on a straight line add to 180°.'),
  (r'likely', 'The more there are, the more likely you take one.'),
  (r'both are', 'Find the chance of one, then multiply.'),
  (r'What is the chance', 'How many do you want? How many are there in all?'),
  // Patterns
  (r'[Mm]atch(stick|es)', 'How many more does each new pattern use?'),
  (
    r'goes (up|down) by',
    'The first number needs no jump. Count the jumps after it.'
  ),
  (r'What comes next', 'What changes from each one to the next?'),
  // Sharing and grouping
  (
    r'buses|How many boxes are needed',
    'Everyone needs a place, even the ones left over.'
  ),
  (
    r'shared equally|does each child get',
    'Deal them out one at a time, like cards.'
  ),
  (
    r'\d eats|gives away|fly away|How many are left',
    'Some are taken away, so the answer is smaller.'
  ),
  (
    r'(halves|thirds|quarters|fifths) are in',
    'How many parts are in one whole?'
  ),
  (r'fraction is equal', 'Multiply the top and the bottom by the same number.'),
]);

final _words = _patterns(const [
  (
    r'closest in meaning|same as "|nearly the same',
    'Swap it into a sentence. Does the meaning change?'
  ),
  (r'opposite', 'Think of what the word means, then turn it around.'),
  (r'simile', 'Look for "like" or "as".'),
  (r'metaphor', 'Look for one thing said to be another.'),
  (r'hyperbole', 'Look for something said much too big to be true.'),
  (r'personification', 'Look for a thing that acts like a person.'),
  (r'opinion', 'Could somebody disagree with it?'),
  (r'prefix|suffix', 'Think of other words with the same part.'),
  (r'spelt correctly|correct spelling', 'Say each part of the word slowly.'),
  (
    r'spelling mistake',
    'Look for a word that does not look like it does in books.'
  ),
  // Grammar
  (r'adjective', 'Which word tells you what something is like?'),
  (r'adverb', 'Which word tells you how, when or where?'),
  (r'preposition', 'Which word tells you where something is or goes?'),
  (r'main clause', 'Which part could be a sentence by itself?'),
  (r'subordinate clause', 'Which part cannot be a sentence by itself?'),
  (r'joins these', 'Say both facts in one sentence of your own.'),
  (r'(is|word) a verb', 'Which word is something you can do?'),
  (r'abstract noun', 'Look for something you cannot see or touch.'),
  (
    r'comes from the verb|kind of word is',
    'Try putting "the" or "very" in front.'
  ),
  (r'same form', 'Do all the words in the list end the same way?'),
  (r'closely at the verb', 'Is the sentence about one, or more than one?'),
  (r'\bnoun', 'Look for the name of a person, place or thing.'),
  (r'pronoun|can replace', 'Look for a word that stands in for a name.'),
  (r'does the verb have to match', 'Who or what is the sentence about?'),
  (r'passive voice', 'Start with the thing that has something done to it.'),
  (r'fragment', 'Look for a sentence with no verb.'),
  (
    r'shows the .* of (one|several)|belong',
    'Is there one owner, or more than one?'
  ),
  (r'semicolon', 'Each side must make sense by itself.'),
  (r'short way to write', 'The apostrophe goes where letters were taken out.'),
  (r'One word is wrong', 'Read it aloud. Where does it sound odd?'),
  (r'begins? a story', 'Think of how your favourite stories start.'),
  (
    r'completes the sentence',
    'Read the whole sentence with each word in the gap.'
  ),
]);

const _oneStep = 'Work out what one step is worth. Then count the steps.';
const _clock = 'Jump to the next whole hour first, then add the rest.';

/// Used when no pattern fits, so these must suit anything in the topic.
const _byTopic = {
  'number': 'Think about what each digit is worth.',
  'counting': 'Look at how much the numbers change each time.',
  'addition': 'Break the numbers into parts that are easy to add.',
  'subtraction': 'Count up from the smaller number to check.',
  'multiplication': 'Use a times table you know well, then adjust.',
  'division': 'Ask what you multiply by to get back to the start.',
  'fractions': 'Work out one equal part first.',
  'problems': 'Do one step at a time, and write each answer down.',
  'time': 'Write down what you know, then work out one step at a time.',
  'measurement': 'Check the units, then picture it.',
  'data': 'Find the numbers you need and ignore the rest.',
  'patterns': 'Find the rule, then use it once more.',
  'shape': 'Sketch the shape and mark what you know.',
  'chance': 'Count the ways you want, then count all the ways.',
  'spelling': 'Say the word slowly and picture how it looks in a book.',
  'grammar': 'Read each choice aloud. Which one sounds right?',
  'punctuation': 'Read it aloud and listen for where you pause.',
  'vocabulary': 'Try each one in turn. Which fits best?',
  'sequence': 'Look for clues such as then, it and she. What do they point to?',
  'facts': 'Cross out the answers you know are wrong.',
};

const _wordy = {'spelling', 'grammar', 'punctuation', 'vocabulary'};
const _plain = {'sequence', 'facts'};

String hintFor(String text, String topic) {
  if (!_byTopic.containsKey(topic)) {
    return 'Go back to the text and find the part it asks about.';
  }
  if (!_plain.contains(topic)) {
    for (final (pattern, hint) in _wordy.contains(topic) ? _words : _numbers) {
      if (pattern.hasMatch(text)) return hint;
    }
  }
  return _byTopic[topic]!;
}

/// Younger children get the plainer way of asking. The question is the same.
String plainly(String text, int level) => level > 4
    ? text
    : text
        .replaceFirst('Which word is closest in meaning to',
            'Which word means nearly the same as')
        .replaceFirst('Match each word to the word closest in meaning.',
            'Match each word to one that means nearly the same.');
