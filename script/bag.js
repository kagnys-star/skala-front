var itemPool = ["지갑", "이어폰", "노트북", "생수", "우산", "화장품", "커피", "양말", "동전", "나뭇가지"];

function showMyBag() {
  var myBag = loadBag();

  if (myBag === null) {
    myBag = generateRandomBag();
  }

  alert(formatBag(myBag, "🎒 내 가방 속 물품"));

  var roll = Math.random();
  var eventMessage;

  if (roll < 0.1) {
    eventMessage = "😴 오늘은 가방에 아무 일도 일어나지 않았어요.";
  } else if (roll < 0.6) {
    eventMessage = stealItem(myBag);
  } else {
    eventMessage = addItem(myBag);
  }

  var total = getTotalCount(myBag);

  if (total === 0) {
    myBag = generateRandomBag();
    eventMessage += "\n\n🏠 가방이 텅 비어서 다시 집에 다녀왔어요!";
  } else if (total > 5) {
    var donatedName = donateRandomItem(myBag);
    eventMessage += "\n\n🎁 " + donatedName + "을(를) 기부했어요!";
  }

  saveBag(myBag);

  alert(eventMessage + "\n\n" + formatBag(myBag, "🎒 현재 가방 상태"));
}

function generateRandomBag() {
  var bag = [];
  var total = 4;

  for (var i = 0; i < total; i++) {
    addUnit(bag, randomItemName());
  }

  return bag;
}

function addItem(bag) {
  var name = randomItemName();
  addUnit(bag, name);
  return "👼 천사가 가방에 " + name + "을(를) 넣어줬어요! ✨";
}

function stealItem(bag) {
  var index = Math.floor(Math.random() * bag.length);
  var item = bag[index];
  var name = item.name;

  removeUnit(bag, index);

  return "👹 가방 괴물이 나타나서 " + name + "을(를) 훔쳐갔어요!";
}

function donateRandomItem(bag) {
  var index = Math.floor(Math.random() * bag.length);
  var name = bag[index].name;

  removeUnit(bag, index);

  return name;
}

function addUnit(bag, name) {
  for (var i = 0; i < bag.length; i++) {
    if (bag[i].name === name) {
      bag[i].count++;
      return;
    }
  }
  bag.push({ name: name, count: 1 });
}

function removeUnit(bag, index) {
  if (bag[index].count > 1) {
    bag[index].count--;
  } else {
    bag.splice(index, 1);
  }
}

function randomItemName() {
  return itemPool[Math.floor(Math.random() * itemPool.length)];
}

function getTotalCount(bag) {
  var total = 0;
  for (var i = 0; i < bag.length; i++) {
    total += bag[i].count;
  }
  return total;
}

function formatBag(bag, title) {
  var text = title + "\n\n";

  if (bag.length === 0) {
    text += "가방이 비어있어요...";
    return text;
  }

  for (var i = 0; i < bag.length; i++) {
    text += bag[i].name + " - " + bag[i].count + "개\n";
  }

  return text;
}

function saveBag(bag) {
  localStorage.setItem("myBagState", JSON.stringify(bag));
}

function loadBag() {
  var saved = localStorage.getItem("myBagState");
  return saved ? JSON.parse(saved) : null;
}

document.getElementById("bag-btn").addEventListener("click", showMyBag);
