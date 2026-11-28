let ball;
let hits = 0, misses = 0;

let moveAmount;

function setup() {
  createCanvas(720, 540);
  ball = new Ball(width / 2, height / 2);
  paddleL = new Paddle(40, mouseY, height / 5);
  paddleR = new Paddle(width-40, mouseY, height / 5);
  textSize(24);
  textFont('Arial');
  moveAmount = height/2;
}

function draw() {
  background(220);
  
  
  if (keyIsDown(UP_ARROW)){
    moveAmount -= 5;
  } 
  else if (keyIsDown(DOWN_ARROW)) {
    moveAmount += 5;
  }
  
  details();
  
  paddleL.updateBounds(moveAmount);
  paddleR.updateBounds(mouseY);

  ball.moveBall();
  
  paddleL.drawPaddle();
  paddleR.drawPaddle();
  ball.drawBall();
  
  
  
}


function details() {
  // BACKGROUND SHAPES
  rectMode(CORNER)
  stroke(100);
  noFill();
  rect(10,10, width-20, height-20)
  line(width/2,10,width/2, height-10)
  
  stroke(100);
  fill('green');
  textAlign(RIGHT);
  text(hits, width/2 - 20, 50)
  
  fill('red');
  textAlign(LEFT);
  text(misses, width/2 + 20, 50)
}


class Ball {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 20;
    this.speedY = 3;
    this.speedX = -5;
  }

  checkBall(lowerY, upperY) {
    // // CHECK LEFT SIDE
    // if (this.x < 50 && this.x > 40 && this.y > lowerY && this.y < upperY) {
    //   let mouseSpeed = pmouseY - mouseY;
    //   let factor = random(.8, 1.2)
    //   if (abs(mouseSpeed) > 5) {
    //       this.speedY = mouseSpeed*0.25;
    //     } else {
    //       this.speedY *= 0.5;
    //     }
    //   this.speedX = -this.speedX * factor;
    //   }
    // // CHECK RIGHT SIDE
    // if (this.x > width-50 && this.x < width-40 && this.y > lowerY && this.y < upperY) {
    //   let mouseSpeed = pmouseY - mouseY;
    //   let factor = random(.8, 1.2)
    //   if (abs(mouseSpeed) > 5) {
    //       this.speedY = mouseSpeed*0.25;
    //     } else {
    //       this.speedY *= 0.5;
    //     }
    //   this.speedX = -this.speedX * factor;
    //   }
    // // CHECK ROOF AND FLOOR
    // if (this.y > height-20 || this.y < 20) 
    //   this.speedY = -this.speedY;
    // // CHECK RIGHT EXIT
    // if (this.x > width-20) {
    //   this.x = width/2;
    //   this.speedY *= 0.5;
    //   hits++;
    //   }
    // // CHECK LEFT EXIT
    // if (this.x < 20) {
    //   misses++;
    //   this.x = width/2;
    //   this.speedY *= 0.5;
    }
  }

  moveBall() {
    this.x -= this.speedX;
    this.y -= this.speedY;
  }

  drawBall() {
    fill(0);
    noStroke();
    circle(this.x, this.y, this.size);
  }
}

class Paddle {
  constructor(x, y, l) {
    this.x = x;
    this.y = y;
    this.l = l;
  }

  drawPaddle(mouseY) {
    rectMode(CENTER);
    fill(0);
    noStroke();
    rect(this.x, this.y, 10, this.l);
  }

  checkPaddle(k) {
    // this.lowerY = this.y - this.l / 2;
    // this.upperY = this.y + this.l / 2;
    // if (k < 0+this.l/2+10) 
    //   this.y = 0 + this.l / 2+10;
    // else if (k > height-this.l/2-10) 
    //   this.y = height - this.l / 2-10;
    // else this.y = k;
    // ball.checkBall(this.lowerY, this.upperY);
  }
}