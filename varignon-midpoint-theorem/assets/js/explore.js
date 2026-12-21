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
      feedback.innerHTML = '<strong>That’s right! ⭐</strong> The four middle points always make a parallelogram. Great job!';
      feedback.style.borderLeftColor = '#6b9c86';
    } else {
      feedback.innerHTML = '<strong>Good try!</strong> The answer is a parallelogram. Try saying the theorem one more time: four middle points make a parallelogram.';
      feedback.style.borderLeftColor = '#d8b33f';
    }
  });
})();
