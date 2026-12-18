const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const R = 8;       // point radius
const SPEED = 2;   // enemy px/frame

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resize();
addEventListener('resize', resize);

const player = { x: canvas.width / 2, y: canvas.height / 2 };
const enemy = { x: 0, y: 0 };
let over = false;
let glow = 0;

const retry = document.getElementById('retry');
retry.addEventListener('click', () => location.reload());

canvas.addEventListener('mousemove', e => {
  player.x = e.clientX;
  player.y = e.clientY;
});

function dot(p, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(p.x, p.y, R, 0, Math.PI * 2);
  ctx.fill();
}

// 敵の手画像・ユーザーの手画像
const playerImg = new Image();
playerImg.src = 'images/player-adam-hand.jpg';
const enemyImg = new Image();
enemyImg.src = 'images/enemy-god-hand.jpg';

function loop() {
  if (!over) {
    const dx = player.x - enemy.x, dy = player.y - enemy.y;
    const d = Math.hypot(dx, dy);
    if (d <= R * 2) {
      over = true;
      setTimeout(() => { retry.hidden = false; }, 2000);
    } else {
      enemy.x += dx / d * SPEED;
      enemy.y += dy / d * SPEED;
    }
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dot(player, '#4af');
  dot(enemy, '#f44');
  // player image: right edge at the dot; enemy image: left edge at the dot
  if (playerImg.complete && playerImg.naturalWidth)
    ctx.drawImage(playerImg, player.x, player.y - playerImg.height / 2);
  if (enemyImg.complete && enemyImg.naturalWidth)
    ctx.drawImage(enemyImg, enemy.x - enemyImg.width, enemy.y - enemyImg.height / 2);
  if (over) {
    // glow expands from screen center
    glow += 15;
    const cx = canvas.width / 2, cy = canvas.height / 2;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, glow);
    g.addColorStop(0, 'rgba(255, 240, 150, 1)');
    g.addColorStop(1, 'rgba(255, 240, 150, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '48px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2);
  }
  requestAnimationFrame(loop);
}
loop();
