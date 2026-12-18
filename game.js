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
    ctx.fillStyle = '#fff';
    ctx.font = '48px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2);
  }
  requestAnimationFrame(loop);
}
loop();
