// Bullet checks type to see what fired it. If enemy, cant hit enemy types. If player, cant hit player type.

class Bullet {
  constructor(x, y, vector, speed, target) {
    this.target = target;
    this.position = createVector(x, y);
    this.targetDirection = vector;
    // set up velocity/direction
    this.direction = p5.Vector.sub(this.targetDirection, this.position);
    this.direction.setMag(speed);
  }

  update() {
    this.move();
    this.show();
  }

  move() {
    this.position.add(this.direction);
  }

  show() {
    fill(0);
    circle(this.position.x, this.position.y, 5);
  }

  isOffScreen() {
    return (
      this.position.x < 0 ||
      this.position.x > width ||
      this.position.y < 0 ||
      this.position.y > height
    );
  }

  isTouching(other) {
    return (
      dist(
        other.position.x,
        other.position.y,
        this.position.x,
        this.position.y
      ) <
      other.size / 2 && 
      other.type == this.target
    );
  }
}
