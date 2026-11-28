class Boom {
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.lifeSpan = 0;
  }

  explode() {
    this.size += 10;
    this.show();
    return this.lifeSpan++;
  }

  show() {
    noFill();
    stroke("yellow");
    strokeWeight(5);
    circle(this.x, this.y, this.size);
  }

  isTouching(other) {
    return (
      dist(other.position.x, other.position.y, this.x, this.y) <
        (other.size + this.size) / 2 &&
      dist(other.position.x, other.position.y, this.x, this.y) >
        (other.size + this.size) / 2 - 20
    );
  }
}
