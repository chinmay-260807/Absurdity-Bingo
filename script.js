// ===== BASIC SETUP =====
const board = document.getElementById("bingoBoard");
const resetBtn = document.getElementById("resetBtn");
const shareBtn = document.getElementById("shareBtn");

// ===== BINGO CATEGORIES =====
const categories = [
  "🤨 This Can’t Be Real",
  "🤖 Tech Gone Wrong",
  "🎭 Unexpected Plot Twist",
  "🧪 Science Did WHAT?",
  "📰 Headline Whiplash",
  "🏢 Corporate Oops",
  "🌍 Nature Fighting Back",
  "💸 Money Logic Failed",
  "👀 You Had One Job",
  "📱 Social Media Chaos",
  "🚨 Rules Were Optional",
  "🛸 Are We Sure?",
  "🎤 Quote That Aged Badly",
  "🧠 Decisions Were Made",
  "🎯 Self Own",
  "🤦 Just… Why?",
  "🥴 This Is Legal?",
  "🎢 Emotional Whiplash",
  "🗞️ Real News, Fake Energy",
  "🌀 Reality Glitch",
  "🧯 Problem Created",
  "🚀 Nailed It (Accidentally)",
  "😬 Awkward Timing",
  "📉 Epic Backfire",
  "🎬 Feels Scripted"
];

// ===== SHUFFLE FUNCTION =====
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// ===== CREATE BOARD =====
function createBoard() {
  board.innerHTML = "";

  const shuffled = shuffle([...categories]).slice(0, 25);

  shuffled.forEach(text => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.textContent = text;

    cell.addEventListener("click", (e) => {
      cell.classList.toggle("active");
      spawnEmoji(e.clientX, e.clientY);
      checkBingo();
    });

    board.appendChild(cell);
  });
}

// ===== BINGO CHECK =====
function checkBingo() {
  const cells = [...document.querySelectorAll(".cell")];
  const active = cells.map(c => c.classList.contains("active"));

  const lines = [
    [0,1,2,3,4], [5,6,7,8,9], [10,11,12,13,14],
    [15,16,17,18,19], [20,21,22,23,24],
    [0,5,10,15,20], [1,6,11,16,21],
    [2,7,12,17,22], [3,8,13,18,23],
    [4,9,14,19,24],
    [0,6,12,18,24], [4,8,12,16,20]
  ];

  if (lines.some(line => line.every(i => active[i]))) {
    setTimeout(() => {
      alert("🎉 BINGO! Reality officially lost it.");
    }, 100);
  }
}

// ===== EMOJI POP =====
function spawnEmoji(x, y) {
  const emojis = ["😂", "🤯", "🤦", "🤣", "🙃"];
  const emoji = document.createElement("div");

  emoji.className = "emoji";
  emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  emoji.style.left = x + "px";
  emoji.style.top = y + "px";

  document.body.appendChild(emoji);
  setTimeout(() => emoji.remove(), 1000);
}

// ===== SHARE BUTTON (SAFE) =====
shareBtn.addEventListener("click", () => {
  if (navigator.share) {
    navigator.share({
      title: "Absurdity Bingo",
      text: "Reality is stranger than fiction 😄",
      url: location.href
    });
  } else {
    alert("Sharing works on mobile browsers only 📱");
  }
});

// ===== RESET BUTTON =====
resetBtn.addEventListener("click", createBoard);

// ===== START GAME =====
createBoard();
