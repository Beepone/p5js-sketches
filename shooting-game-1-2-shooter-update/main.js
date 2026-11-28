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

let activated = false;
let sound;
let sound1;


function preload() {
  sound = loadSound('assets/ORBIT_FX_Lazer_Bubble.wav')
  sound1 = loadSound('assets/ESM_Bubble_Pop_Shoot_v2_Game_Organic_Cartoon.wav')
}

function setup() {
  sound.setVolume(0.2);
  sound1.setVolume(0.2);
  createCanvas(600, 400);
  player = new Player();
  playerDirection = createVector(0, 0);
  for (let i = 0; i < 4; i++) {
    switch (i) {
      case 1:
        print("Shooter");
        enemies[i] = new Shooter(1, 2, 0.35, 1, 20, 30);
        break;
      default:
        print("Chaser");
        enemies[i] = new Chaser(1, 5, 0.35, 1, 25, 40);
        break;
    }
  }
}

function draw() {
  background(255);
  if (!activated) {
    interface();
    if (mouseIsPressed) {
      bullets.splice(0, bullets.length);
      player.position.x = width / 2;
      player.position.y = height / 2;
      activated = true;
      score = 0;
    }
  } else gameOn();
}

function interface() {
  background(100);
  fill(255);
  textSize(24);
  textAlign(CENTER, BASELINE);
  text("Click To Play", width / 2, height / 2);

  text("Score: " + score, width / 2, height / 5);
}

function gameOn() {
  shooting();

  // BULLET LOGIC
  for (let i = 0; i < bullets.length; i++) {
    bullets[i].update();

    // SCREEN CHECK
    if (bullets[i].isOffScreen()) {
      if (bullets[i].target == "Enemy") shots++;
      bullets.splice(i, 1);
      break;
    }

    // ENEMY BULLETS -> PLAYER
    if (bullets[i].isTouching(player)) {
      lives--;
      bullets.splice(i, 1);
      break;
    }

    // PLAYER BULLETS -> ENEMY
    for (let j = 0; j < enemies.length; j++) {
      if (bullets[i] && bullets[i].isTouching(enemies[j])) {
        if (--enemies[j].health == 0) {
          enemies[j].resetPos();
        }
        bullets.splice(i, 1);
        score++;
        if (score % 100 == 0) {
          let randVal = floor(random(1, 5));
          print(randVal);
          switch (randVal) {
            case 1:
              print("Shooter");
              enemies.push(new Shooter(1, 2, 0.35, 1, 20, 30));
              break;
            default:
              print("Chaser");
              enemies.push(new Chaser(1, 5, 0.35, 1, 25, 40));
              break;
          }
        }
        shots++;
        break;
      }
    }
  }

  player.update();

  // ENEMY CONTACT LOGIC
  for (let i = 0; i < enemies.length; i++) {
    enemies[i].update();
    if (enemies[i].isTouching(player)) {
      enemies[i].resetPos();
      lives--;
    }
  }
  if (lives <= 0) {
    activated = false;
    shots = 0;
    lives = 3;
    enemies.splice(4, enemies.length - 1);
    for (let j = 0; j < enemies.length; j++) enemies[j].resetPos();
  }

  // BOOM LOGIC
  if (boom != null) {
    boomLifeSpan = boom.explode();
    for (let i = 0; i < enemies.length; i++)
      if (boom.isTouching(enemies[i])) enemies[i].resetPos();
    if (boomLifeSpan == 200) boom = null;
  }
  playMap();
}

function playMap() {
  noStroke();
  fill(0, 255, 0);
  textSize(20);
  text(score, 50, 50);
  fill(255, 0, 0);
  text(lives, width - 50, 50);
  fill(0, 0, 255);
  if (shots != 0) text(round((score / shots) * 100) + "%", width / 2, 50);
}

// function key() {
//   if (keyCode == 90)
//     player.shoot();
//   }
