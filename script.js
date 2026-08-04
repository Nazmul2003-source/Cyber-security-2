function checkScore() {
  let score = 0;

  const q1 = document.querySelector('input[name="q1"]:checked');
  const q2 = document.querySelector('input[name="q2"]:checked');
  const q3 = document.querySelector('input[name="q3"]:checked');
  const q4 = document.querySelector('input[name="q4"]:checked');
  const q5 = document.querySelector('input[name="q5"]:checked');

  if (q1) score += Number(q1.value);
  if (q2) score += Number(q2.value);
  if (q3) score += Number(q3.value);
  if (q4) score += Number(q4.value);
  if (q5) score += Number(q5.value);

  const percentage = (score / 5) * 100;

  let message = "";

  if (percentage >= 60) {
    message = "Pass ✅";
  } else {
    message = "Fail ❌";
  }

  document.getElementById("result").innerHTML =
    "Score: " + score + " / 5<br>" +
    "Percentage: " + percentage.toFixed(0) + "%<br>" +
    message;
}

function resetQuiz() {
  const radios = document.querySelectorAll('input[type="radio"]');
  radios.forEach(radio => radio.checked = false);

  document.getElementById("result").innerHTML = "";
}