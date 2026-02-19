const checkBtn = document.getElementById("check-btn");
const replayBtn = document.getElementById("replay-btn");
const feedback = document.getElementById("feedback");
const challenges = [...document.querySelectorAll(".challenge")];
const surprise = document.getElementById("surprise");
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");

let hearts = [];
let animating = false;

function normalize(value) {
  return value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function checkAnswers() {
  const allGood = challenges.every((item) => {
    const input = item.querySelector("input");
    const expected = normalize(item.dataset.answer);
    const got = normalize(input.value);

    const ok = got === expected;
    input.style.borderColor = ok ? "#66ffb0" : "#ff9393";
    return ok;
  });

  feedback.className = allGood ? "ok" : "error";
  feedback.textContent = allGood
    ? "¡Perfecto! Te ganaste la sorpresa 💖"
    : "Casi... revisa las pistas e inténtalo otra vez.";

  if (allGood) {
    surprise.classList.remove("hidden");
    startHearts();
  }
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * devicePixelRatio;
  canvas.height = rect.height * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function spawnHeart() {
  hearts.push({
    x: Math.random() * canvas.clientWidth,
    y: canvas.clientHeight + 20,
    size: 10 + Math.random() * 18,
    speed: 0.5 + Math.random() * 1.2,
    sway: Math.random() * 2,
    opacity: 0.5 + Math.random() * 0.5,
  });
}

function drawHeart(x, y, size, opacity) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 20, size / 20);
  ctx.globalAlpha = opacity;
  ctx.fillStyle = "#ff74b4";

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(0, -3, -5, -10, -12, -10);
  ctx.bezierCurveTo(-20, -10, -20, 0, -20, 0);
  ctx.bezierCurveTo(-20, 8, -12, 13, 0, 20);
  ctx.bezierCurveTo(12, 13, 20, 8, 20, 0);
  ctx.bezierCurveTo(20, 0, 20, -10, 12, -10);
  ctx.bezierCurveTo(5, -10, 0, -3, 0, 0);
  ctx.fill();

  ctx.restore();
}

function animate() {
  if (!animating) return;

  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  if (Math.random() < 0.22) spawnHeart();

  hearts = hearts.filter((h) => h.y > -25);

  hearts.forEach((h, idx) => {
    h.y -= h.speed;
    h.x += Math.sin((h.y + idx) / 22) * h.sway;
    drawHeart(h.x, h.y, h.size, h.opacity);
  });

  requestAnimationFrame(animate);
}

function startHearts() {
  hearts = [];
  animating = true;
  animate();
  setTimeout(() => {
    animating = false;
  }, 7000);
}

window.addEventListener("resize", resizeCanvas);
checkBtn.addEventListener("click", checkAnswers);
replayBtn.addEventListener("click", startHearts);
resizeCanvas();
