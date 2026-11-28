let boom = null;
let boomLifeSpan;
let player;
let enemies = [];
let bullets = [];
let backGround;

let shots = 0;
let score = 0;
let lives = 3;

let count = 0;

// the bigger the number, the slower the rate of fire
let rateOfFire = 10;

function setup() {
  createCanvas(1200, 800);
  player = new Player();
  playerDirection = createVector(0,0);
  for(let i = 0; i < 4; i++)
    enemies[i] = new Enemy();
}

function draw() {
  background(255);
  
  
  shooting();
  
  
  for (let i = 0;i < bullets.length;i++) {
    bullets[i].update();
    if(bullets[i].isOffScreen()) {
      bullets.splice(i,1);
      shots++;
      break;
    }
    for(let j = 0; j < enemies.length;j++)
      if (bullets[i].isTouching(enemies[j])) {
        enemies[j].health--;
        if (enemies[j].health == 0)
          enemies[j].resetPos();
        bullets.splice(i,1);
        score++;
        if (score%100 == 0)
          enemies.push(new Enemy())
        shots++;
        break;
      }
  }
  
  player.update();
  
  
  for (let i = 0;i < enemies.length;i++)
  {
    enemies[i].update();
    if(enemies[i].isTouching(player)) {
      enemies[i].resetPos();
      lives--;
      if(lives == 0) {
        score = 0;
        shots = 0;
        lives = 3;
        enemies.splice(4,enemies.length-1);
        for (let j = 0;j < enemies.length;j++)
          enemies[j].resetPos();
        break;
      }
    }
  }
  if(boom != null) {
    boomLifeSpan = boom.explode();
    for (let i = 0;i < enemies.length;i++)
      if(boom.isTouching(enemies[i]))
        enemies[i].resetPos();
    if (boomLifeSpan == 200)
      boom = null;
  }
  playMap();
}



function playMap() {
  noStroke();
  fill(0,255,0);
  textSize(20);
  text(score, 50, 50);
  fill(255,0,0);
  text(lives, width-50, 50)
  fill(0,0,255);
  if (shots != 0)
    text(round((score/shots)*100) + "%", width/2, 50)
}

// function key() {
//   if (keyCode == 90)
//     player.shoot();
//   }