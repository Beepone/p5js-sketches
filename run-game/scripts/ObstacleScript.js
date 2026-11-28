let loseScreen = false;

class Obstacle {
  constructor(img, i) {
    this.img = img;
    this.w = 64 * 4;
    this.h = 32 * 4;
    this.x = random(width + this.w, width + this.w + 2000);
    this.y = height * 0.89 - 128;
  }
  show() {
    image(this.img, this.x, this.y, this.w, this.h);
    if (this.x < -this.w) this.newPos();
  }

  newPos() {
    this.x = random(width + this.w, width + this.w + 2000);
  }

  checkHit() {
    let distance = dist(
      player.x + player.w / 2,
      player.y + player.w / 2,
      this.x + this.w / 2,
      this.y + this.w / 2
    );
    if (distance < 125) activated = false;
  }
}
