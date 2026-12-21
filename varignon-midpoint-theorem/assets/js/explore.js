(() => {
  const form = document.getElementById('knowledge-quiz');
  const feedback = document.getElementById('quiz-feedback');
  if (!form || !feedback) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answer = new FormData(form).get('answer');
    feedback.hidden = false;
    if (!answer) {
      feedback.innerHTML = '<strong>Choose an answer first.</strong> Think about the defining property shown in the proof.';
      return;
    }
    if (answer === 'b') {
      feedback.innerHTML = '<strong>Correct.</strong> The four midpoints, joined in order, always form a parallelogram. The original quadrilateral does not need to be a rectangle or a square.';
      feedback.style.borderLeftColor = '#6b9c86';
    } else {
      feedback.innerHTML = '<strong>Not quite.</strong> A rectangle or square is possible in special cases, but the theorem guarantees a parallelogram for every quadrilateral.';
      feedback.style.borderLeftColor = '#d8b33f';
    }
  });
})();
