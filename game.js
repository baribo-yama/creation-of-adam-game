const DOT_RADIUS = 8;
const ENEMY_SPEED = 2;           // px/frame
const GLOW_GROWTH = 15;          // px/frame
const RETRY_DELAY_MS = 2000;

const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const retryButton = document.getElementById('retry');

const player = { x: 0, y: 0, image: loadImage('images/player-adam-hand.jpg') };
const enemy = { x: 0, y: 0, image: loadImage('images/enemy-god-hand.jpg') };
let isGameOver = false;
let glowRadius = 0;

function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image;
}

function resizeCanvas() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}

// ---- update ----

function update() {
  if (isGameOver) return;

  const dx = player.x - enemy.x;
  const dy = player.y - enemy.y;
  const distance = Math.hypot(dx, dy);

  if (distance <= DOT_RADIUS * 2) {
    endGame();
    return;
  }
  enemy.x += (dx / distance) * ENEMY_SPEED;
  enemy.y += (dy / distance) * ENEMY_SPEED;
}

function endGame() {
  isGameOver = true;
  setTimeout(() => { retryButton.hidden = false; }, RETRY_DELAY_MS);
}

// ---- draw ----

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawDot(player, '#4af');
  drawDot(enemy, '#f44');
  drawPlayerImage();
  drawEnemyImage();
  if (isGameOver) drawGameOver();
}

function drawDot(point, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(point.x, point.y, DOT_RADIUS, 0, Math.PI * 2);
  ctx.fill();
}

function isLoaded(image) {
  return image.complete && image.naturalWidth > 0;
}

// image's left edge at the dot, vertically centered
function drawPlayerImage() {
  if (!isLoaded(player.image)) return;
  ctx.drawImage(player.image, player.x, player.y - player.image.height / 2);
}

// image's right edge at the dot, vertically centered
function drawEnemyImage() {
  if (!isLoaded(enemy.image)) return;
  ctx.drawImage(enemy.image, enemy.x - enemy.image.width, enemy.y - enemy.image.height / 2);
}

function drawGameOver() {
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  // glow expanding from the screen center
  glowRadius += GLOW_GROWTH;
  const glow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, glowRadius);
  glow.addColorStop(0, 'rgba(255, 240, 150, 1)');
  glow.addColorStop(1, 'rgba(255, 240, 150, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#fff';
  ctx.font = '48px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GAME OVER', centerX, centerY);
}

// ---- main ----

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

resizeCanvas();
player.x = canvas.width / 2;
player.y = canvas.height / 2;

addEventListener('resize', resizeCanvas);
canvas.addEventListener('mousemove', e => {
  player.x = e.clientX;
  player.y = e.clientY;
});
retryButton.addEventListener('click', () => location.reload());

loop();
