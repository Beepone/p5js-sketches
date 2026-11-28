let floors, 
    first, 
    hills, 
    mountains, 
    clouds;

let player;

let obstacles = [];
let obstacle1;
let obstacle2;

let activated = false;
let speed = 2;

let gravity = 0.6;
let friction = 0.9;

let moveUp = false,
    moveDown = false,
    moveRight = false,
    moveLeft = false;
let jumping = false;
let canJump = false;

let mainChar;

function preload() {
  // Obstacles
  obstacle1 = loadImage("assets/Danger1.png");
  obstacle2 = loadImage("assets/Danger2.png");

  // Main char
  mainChar = loadImage("assets/Main_Char-export.png");

  // Background
  floors = loadImage("assets/Floor.png");
  first = loadImage("assets/First.png");
  hills = loadImage("assets/Hills.png");
  mountains = loadImage("assets/Mountains.png");
  clouds = loadImage("assets/Clouds.png");
}

function setup() {
  createCanvas(800, 400);
  player = new Player(mainChar, width / 5, height / 2, 128, 128);
  floorsObj = new Background(floors);
  firstObj = new Background(first);
  hillsObj = new Background(hills);
  mountainsObj = new Background(mountains);
  cloudsObj = new Background(clouds);
  for (let i = 0; i < 3; i++) obstacles[i] = new Obstacle(obstacle1, i);
}

function draw() {
  if (!activated) interface();
  else gameOn();
}

function gameOn() {
  cloudsObj.show();
  mountainsObj.show();
  hillsObj.show();
  firstObj.show();
  floorsObj.show();

  for (let i = 0; i < 3; i++) {
    obstacles[i].checkHit();
    obstacles[i].show();
    for (let j = 0; j < 3; j++) {
      if (
        dist(obstacles[i].x, obstacles[i].y, obstacles[j].x, obstacles[i].y) <
          obstacles[i].w * 2 &&
        i != j
      ) {
        obstacles[i].newPos();
      }
    }
  }
  moveBackground(6);
  player.playerInput();
  player.show();
}

function interface() {
  for (let i = 0; i < 3; i++) {
    obstacles[i].newPos();
  }
  background(75);
  fill(255);
  textSize(24);
  textAlign(CENTER, BASELINE);
  text("Click To Play", width / 2, height / 2);
}

function moveBackground(xspeed) {
  floorsObj.x -= xspeed;
  firstObj.x -= xspeed / 3;
  hillsObj.x -= xspeed / 6;
  mountainsObj.x -= xspeed / 9;
  cloudsObj.x -= xspeed / 12;
  for (let i = 0; i < 3; i++) obstacles[i].x -= xspeed;
}
