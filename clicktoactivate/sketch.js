class Fly {
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
  }

  show() {
    rectMode(CENTER);
    noStroke();

    rect(this.x, this.y, this.w, this.h);
  }

  checkOffScreen() {
    if (this.x < 0 - this.w / 2) 
      this.x = width + this.w / 2;
    else if (this.x > width + this.w / 2) 
      this.x = 0 - this.w / 2;

    if (this.y < 0 - this.h / 2) 
      this.y = height + this.h / 2;
    else if (this.y > height + this.h / 2) 
      this.y = 0 - this.h / 2;
  }
}

let fly;
let xspeed = 1;
let yspeed = 2;
let activated = false;



function setup() {
  createCanvas(400, 400);
  fly = new Fly(50, 50, 20, 10);
}

function draw() {
  background(25);
  if(!activated)
    interface(); 
  else
    gameOn();
}

function gameOn() {
  fly.y += yspeed;
  fly.x += xspeed;
  fly.show();
  fly.checkOffScreen();
}

function interface() {
  fill(255);
  textSize(24)
  textAlign(CENTER, BASELINE);
  text('Click To Play', width/2, height/2);
}

function keyPressed() {
  print(keyCode); // W = 87, A = 65, S = 83, D = 68
}

function keyReleased() {
  print(keyCode);
}

function mousePressed() {
  activated = true;
}