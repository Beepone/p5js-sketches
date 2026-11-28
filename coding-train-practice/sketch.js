// Object Communication Part 1
// Code! Programming with p5.js
// The Coding Train / Daniel Shiffman
// https://thecodingtrain.com/beginners/p5js/7.6-object-communication-1.html
// https://youtu.be/W1-ej3Wu5zg
// https://editor.p5js.org/codingtrain/sketches/OG-_2K16

let bubbles = [];

function setup() {
  createCanvas(600, 400);
  for (let i = 0; i < 10; i++)
    bubbles[i] = new Bubble(random(width), random(height), random(10, 20));
}

function draw() {
  background(0);
  for (var bubble of bubbles) {
    bubble.show();
    bubble.move();
    for (var otherBubble of bubbles) {
      if (bubble !== otherBubble && bubble.intersects(otherBubble)) {
        bubble.changeColor(100);
        break;
        }
      else {
        bubble.changeColor(10);
      }
    }
  }

}

class Bubble {
  constructor(x, y, r = 50) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.brightness = 0;
  }

  intersects(other) {
    let d = dist(this.x, this.y, other.x, other.y);
    return d < this.r + other.r;
  }

  changeColor(bright) {
    this.brightness = bright;
  }

  contains(px, py) {
    let d = dist(px, py, this.x, this.y);
    if (d < this.r) {
      return true;
    } else {
      return false;
    }
  }

  move() {
    this.x = this.x + random(-2, 2);
    this.y = this.y + random(-2, 2);
  }

  show() {
    stroke(255);
    strokeWeight(4);
    fill(this.brightness, 125);
    ellipse(this.x, this.y, this.r * 2);
  }
}
