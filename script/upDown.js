function startGame() {
  var computerNum = Math.floor(Math.random() * 50) + 1;
  var tryCount = 0;
  var maxTries = 10;

  while (tryCount < maxTries) {
    var input = prompt(
      "1부터 50 사이의 숫자를 맞춰보세요! (" + (tryCount + 1) + "/" + maxTries + "번째 시도)"
    );

    if (input === null) {
      alert("게임을 종료합니다.");
      return;
    }

    var userNum = Number(input);
    tryCount++;

    if (userNum > computerNum) {
      alert("Down!");
    } else if (userNum < computerNum) {
      alert("Up!");
    } else {
      handleWin(tryCount);
      return;
    }
  }

  alert("😢 기회를 모두 사용했습니다! 정답은 " + computerNum + "이었습니다.");
}

function handleWin(tryCount) {
  var records = getRecords();
  var isNewRecord = records.length < 3 || tryCount <= records[records.length - 1];

  records.push(tryCount);
  records.sort(function (a, b) {
    return a - b;
  });
  records = records.slice(0, 3);
  localStorage.setItem("updownRecords", JSON.stringify(records));

  var message = "축하합니다! " + tryCount + "번 만에 맞추셨습니다.";

  if (isNewRecord) {
    message += "\n\n🎉🏆 우와!! 전설이 탄생했습니다! 명예의 전당에 이름을 올리셨어요! 🏆🎉";
  }

  message += "\n\n🏅 명예의 전당 (TOP 3)\n";
  for (var i = 0; i < records.length; i++) {
    message += (i + 1) + "위: " + records[i] + "번\n";
  }

  alert(message);
}

function getRecords() {
  var saved = localStorage.getItem("updownRecords");
  return saved ? JSON.parse(saved) : [];
}

document.getElementById("updown-btn").addEventListener("click", startGame);
