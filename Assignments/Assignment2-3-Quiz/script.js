const choices = document.querySelectorAll('.choice');
const result = document.getElementById('result');
let answers = {};

function select(choice) {
  if (Object.keys(answers).length === 3) return; // locked
  const q = choice.dataset.questionId;
  answers[q] = choice.dataset.choiceId;
  document.querySelectorAll(`.choice[data-question-id="${q}"]`).forEach(c => {
    const on = c === choice;
    c.classList.toggle('selected', on);
    c.classList.toggle('faded', !on);
    c.querySelector('.box').src = `images/${on ? 'checked' : 'unchecked'}.png`;
  });
  if (Object.keys(answers).length === 3) showResult();
}

function showResult() {
  const { one, two, three } = answers;
  const winner = two === three ? two : one; // majority, else first question
  document.getElementById('title').textContent = `You got: ${RESULTS_MAP[winner].title}`;
  document.getElementById('text').textContent = RESULTS_MAP[winner].contents;
  const match = COMBOS[`${one}-${two}-${three}`];
  document.getElementById('match').textContent = `Your exact match: ${match.title} - ${match.contents}`;
  result.hidden = false;
}

function restart() {
  answers = {};
  result.hidden = true;
  choices.forEach(c => {
    c.classList.remove('selected', 'faded');
    c.querySelector('.box').src = 'images/unchecked.png';
  });
  document.getElementById('q-one').scrollIntoView();
}

choices.forEach(c => c.addEventListener('click', () => select(c)));
document.getElementById('restart').addEventListener('click', restart);
