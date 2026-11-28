let sound1, sound2
let ballImg, paddleImg, backgroundImg;

let ball1, ball2;
let hits = 0,
  misses = 0;

let moveAmount;

function preload() {
  ballImg = loadImage("Ball.png");
  paddleImg = loadImage("Paddle.png");
  backgroundImg = loadImage("background.png");
  sound1 = loadSound('ESM_Bubble_Pop_Shoot_v2_Game_Organic_Cartoon.wav')
  sound2 = loadSound('ESM_Wrong_Answer_Game_Over_6_Sound_FX_Arcade_Casino_Kids_Mobile_App.wav');
  sound3 = loadSound('ESM_Game_Achievement_7_Sound_FX_Arcade_Casino_Kids_Mobile_App.wav');
}

function setup() {
  imageMode(CENTER);
  createCanvas(720, 540);
  ball1 = new Ball(width / 2, height / 2, -8);
  paddleL = new Paddle(40, mouseY, height / 5);
  paddleR = new Paddle(width - 40, mouseY, height / 5);
  textSize(24);
  textFont('Courier New');
  moveAmount = height / 2;
}

function draw() {
  if (keyIsDown(UP_ARROW)) {
    moveAmount -= 10;
  } else if (keyIsDown(DOWN_ARROW)) {
    moveAmount += 10;
  }

  details();

  paddleL.updateBounds(moveAmount);
  paddleR.updateBounds(mouseY);

  ball1.checkBall();

  ball1.moveBall();

  paddleL.drawPaddle();
  paddleR.drawPaddle();
  ball1.drawBall();
}

function details() {
  // BACKGROUND SHAPES
  image(
    backgroundImg,
    width/2,
    height/2,
    width,
    height,
    0,
    0,
    backgroundImg.width,
    backgroundImg.height,
    COVER
  );

  stroke(100);
  fill("green");
  textAlign(RIGHT);
  text(hits, width / 2 - 20, 50);

  fill("red");
  textAlign(LEFT);
  text(misses, width / 2 + 20, 50);
}

class Ball {
  constructor(x, y, xspeed) {
    this.x = x;
    this.y = y;
    this.size = 20;
    this.speedY = 3;
    this.speedX = xspeed;
  }

  ballCheckPaddle(lowerY, upperY) {
    let factor;
    // CHECK LEFT SIDE
    if (this.x < 50 && this.x > 40 && this.y > lowerY && this.y < upperY){
      let mouseSpeed = pmouseY - mouseY;
      if (this.speedX > 8) factor = random(0.8, 1);
      else if (this.speedX < 5) factor = random(1, 1.2);
      else factor = random(0.8, 1.2);
      if (abs(mouseSpeed) > 5) {
        this.speedY = mouseSpeed * 0.25;
      } else {
        this.speedY *= 0.5;
      }
      this.speedX = -this.speedX * factor;
      sound1.play();
    }
    // CHECK RIGHT SIDE
    if (
      this.x > width - 50 &&
      this.x < width - 40 &&
      this.y > lowerY &&
      this.y < upperY
    ) {
      sound1.play();
      let mouseSpeed = pmouseY - mouseY;
      let factor = random(0.8, 1.2);
      if (abs(mouseSpeed) > 5) {
        this.speedY = mouseSpeed * 0.25;
      } else {
        this.speedY *= 0.5;
      }
      this.speedX = -this.speedX * factor;
    }
  }
  checkBall() {
    // CHECK ROOF AND FLOOR
    if (this.y > height - 20 || this.y < 20) this.speedY = -this.speedY;
    // CHECK RIGHT EXIT
    if (this.x > width - 20) {
      this.x = width / 2;
      this.speedY *= 0.5;
      misses++;
      sound2.play();
    }
    // CHECK LEFT EXIT
    if (this.x < 20) {
      hits++;
      sound3.play();
      this.x = width / 2;
      this.speedY *= 0.5;
    }
  }

  moveBall() {
    this.x -= this.speedX;
    this.y -= this.speedY;
  }

  drawBall() {
    image(ballImg, this.x, this.y, this.size * 1.3, this.size * 1.3);
  }
}

class Paddle {
  constructor(x, y, l) {
    this.x = x;
    this.y = y;
    this.l = l;
    this.lowerY = this.y - this.l / 2;
    this.upperY = this.y + this.l / 2;
  }

  drawPaddle(mouseY) {
    image(paddleImg, this.x, this.y, 10, this.size);
  }

  updateBounds(k) {
    this.lowerY = this.y - this.l / 2;
    this.upperY = this.y + this.l / 2;
    if (k < 0 + this.l / 2 + 10) this.y = 0 + this.l / 2 + 10;
    else if (k > height - this.l / 2 - 10) this.y = height - this.l / 2 - 10;
    else this.y = k;
    if (abs(ball1.x - this.x) < 10) 
      ball1.ballCheckPaddle(this.lowerY, this.upperY);
  }
}
