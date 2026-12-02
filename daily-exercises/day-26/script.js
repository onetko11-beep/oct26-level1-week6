// 



// TODO: register a submit listener on the form, not only a click listener.

// Select the form, input, and feedback elements
const form = document.querySelector('form');
const input = document.querySelector('input');
const feedback = document.querySelector('#feedback'); // Adjust selector (e.g., '.feedback' or '#feedback') to match your HTML

// Listen for the form's submit event
form.addEventListener('submit', (event) => {
  // Prevent the default page reload on Enter or button click
  event.preventDefault();

  // Your submission logic goes here (e.g., reading input.value and updating feedback.textContent)
});


// TODO: prevent default submission; read and trim the current input value.
// TODO: give useful blank/whitespace feedback or a fictional greeting.
// TODO: use textContent for the visible result. No completed answer is supplied.
