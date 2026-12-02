const form = document.querySelector('#golf-form');
const input = document.querySelector('#player-name');
const feedback = document.querySelector('#feedback');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const playerName = input.value.trim();
  if (!playerName) {
    feedback.textContent = 'Please enter your name to sign up for golf.';
    return;
  }

  feedback.textContent = `You're in, ${playerName}! See you on the golf course.`;input.value = '';
});
