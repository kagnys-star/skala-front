function checkGrade() {
  var subjects = ["HTML", "CSS", "JavaScript"];
  var total = 0;

  for (var i = 0; i < subjects.length; i++) {
    var score;

    do {
      var input = prompt(subjects[i] + " 점수를 입력하세요. (0~100 사이 숫자)");
      score = Number(input);
    } while (isNaN(score) || score < 0 || score > 100);

    total += score;
  }

  var average = total / subjects.length;
  var result = average >= 60 ? "합격" : "불합격";
  var resultIcon = average >= 60 ? "✅" : "❌";
  var grade;
  var comment;

  if (average >= 90) {
    grade = "A";
    comment = "천재 아니에요?! 완벽 그 자체! 🎉";
  } else if (average >= 80) {
    grade = "B";
    comment = "훌륭해요! 조금만 더 하면 A예요! 👏";
  } else if (average >= 70) {
    grade = "C";
    comment = "무난하네요! 😊";
  } else if (average >= 60) {
    grade = "D";
    comment = "아슬아슬 합격! 🙂";
  } else if (average >= 50) {
    grade = "E";
    comment = "저런 재능이 없군요 😅";
  } else {
    grade = "F";
    comment = "노오오오오력하세요 💪";
  }

  alert(
    "📊  성적 결과  📊\n" +
    "===================\n" +
    "📚 총점: " + total + "점\n" +
    "📈 평균: " + average.toFixed(2) + "점\n" +
    "🏅 등급: " + grade + "\n" +
    resultIcon + " 결과: " + result + "입니다!\n" +
    "===================\n" +
    comment
  );
}

document.getElementById("grade-btn").addEventListener("click", checkGrade);
