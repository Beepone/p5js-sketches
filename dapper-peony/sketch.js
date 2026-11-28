function setup() {
  createCanvas(960, 540);
  paddle = new Paddle(width-40, 100)
  ball = new Ball(100, 100, 30)
}

function draw() {
  background(220);
  paddle.show(mouseY);
  ball.show();
}

class Ball {
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;
  }
    show() {
      fill(0);
      noStroke();
      circle(this.x, this.y, this.size);
    }
}

class Paddle {
  constructor(x, l) {
    this.x = x;
    this.length = l;
  }
  show(y) {
    rectMode(CENTER);
    fill(0);
    noStroke();
    rect(this.x, y, 15, this.length)
  }
}