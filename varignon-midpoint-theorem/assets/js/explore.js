(() => {
  const form = document.getElementById('knowledge-quiz');
  const feedback = document.getElementById('quiz-feedback');
  if (!form || !feedback) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answer = new FormData(form).get('answer');
    feedback.hidden = false;
    if (!answer) {
      feedback.innerHTML = '<strong>Pick one first!</strong> Think about the special four-sided shape in the middle.';
      return;
    }
    if (answer === 'b') {
      feedback.innerHTML = '<strong>That’s right! ⭐</strong> The four middle points always make a parallelogram. It does not have to be a rectangle or a square.';
      feedback.style.borderLeftColor = '#6b9c86';
    } else {
      feedback.innerHTML = '<strong>Good try!</strong> The answer is a parallelogram. A rectangle or square can happen in special cases, but a parallelogram is always made.';
      feedback.style.borderLeftColor = '#d8b33f';
    }
  });
})();
