// Comments and indentation could be better (I fixed indentation for you)

document.getElementById("mark").addEventListener("click", score);

function score() {
  let count = 0;

  count += markQuestion("ques_1", "message1", "4");
  count += markQuestion("ques_2", "message2", "soccer");
  count += markQuestion("ques_3", "message3", "100");
  count += markQuestion("ques_4", "message4", "yellow");
  count += markQuestion("ques_5", "message5", "hands");
  //calculate
  percent = (count / 5) * 100;
  round = Math.round(percent);

  document.getElementById("num").innerHTML = `${count}/5 (${percent}%)`;

  //comment at the end

  if (count <= 1) {
    document.getElementById("comment").innerHTML = "Better luck next time!";
  } else if (count == 2 || count == 3) {
    document.getElementById("comment").innerHTML = "Keep going!";
  } else {
    document.getElementById("comment").innerHTML = "Good Job!";
  }
}

function markQuestion(inputID, outputID, correctAnswer) {
  let userAnswer = document.getElementById(inputID).value.toLowerCase();
  if (userAnswer === correctAnswer.toLowerCase()) {
    document.getElementById(outputID).innerHTML = "Correct";
    document.getElementById(outputID).style.color = "lime";
    document.getElementById(inputID).style.borderColor = "lime";
    return 1;
  } else {
    document.getElementById(outputID).innerHTML = "Incorrect";
    document.getElementById(outputID).style.color = "red";
    document.getElementById(inputID).style.borderColor = "red";
    return 0;
  }
}
