// Use types to identify multiple types of enemies as one group
// New enemy that stops moving when it reaches the screen and starts firing at the player.
// Rework enemy to not be limited in spawn rate by amount on screen but instead spawn at specific intervals


/*
 // ********************************************************************* \\
||  *****************************CHASER********************************** ||
 \\ ********************************************************************* //
*/

class Chaser {
  constructor(minHP, maxHP, minSpeed, maxSpeed, minSize, maxSize) {
    // setup
    this.minHP = minHP;
    this.maxHP = maxHP;
    this.minSpeed = minSpeed;
    this.maxSpeed = maxSpeed;
    this.minSize = minSize;
    this.maxSize = maxSize;
    this.type = "Enemy";

    this.resetPos();
  }

  resetPos() {
    // POS
    this.position = getRandomStartPosition(25);

    // Stats
    this.speed = random(this.minSpeed, this.maxSpeed);
    this.size = map(
      this.speed,
      this.minSpeed,
      this.maxSpeed,
      this.maxSize,
      this.minSize
    );
    this.health = floor(
      map(this.size, this.minSize, this.maxSize, this.minHP, this.maxHP + 1)
    );

    // Color mapping
    this.r = 255;
    this.g = map(this.speed, this.maxSpeed, this.minSpeed, 193, 0);
    this.b = map(this.speed, this.maxSpeed, this.minSpeed, 94, 0);
  }

  update() {
    this.move();
    this.show();
  }

  move() {
    // Calculate the direction towards the target
    let direction = p5.Vector.sub(player.position, this.position);

    // Set the magnitude of the velocity to the constant speed
    direction.setMag(this.speed);

    // Update the position based on velocity
    this.position.add(direction);
  }

  isTouching(other) {
    return (
      dist(
        other.position.x,
        other.position.y,
        this.position.x,
        this.position.y
      ) <
      (this.size + other.size) / 2
    );
  }

  show() {
    noStroke();
    fill(this.r, this.g, this.b);
    ellipse(this.position.x, this.position.y, this.size, this.size);

    this.healthBar();
  }

  healthBar() {
    fill(255, 0, 0);
    rect(this.position.x - 15, this.position.y - this.size / 2 - 8, 30, 5);
    fill(0, 255, 0);
    rect(
      this.position.x - 15,
      this.position.y - this.size / 2 - 8,
      map(this.health, 0, 5, 0, 30),
      5
    );
  }
}





/*
 // ********************************************************************* \\
||  *****************************SHOOTER********************************* ||
 \\ ********************************************************************* //
*/

class Shooter {
  constructor(minHP, maxHP, minSpeed, maxSpeed, minSize, maxSize) {
    // setup
    this.minHP = minHP;
    this.maxHP = maxHP;
    this.minSpeed = minSpeed;
    this.maxSpeed = maxSpeed;
    this.minSize = minSize;
    this.maxSize = maxSize;
    this.type = "Enemy";
    this.fireRate = 100;
    this.fireCounter = 0;

    this.resetPos();
  }
  
  resetPos() {
    // POS
    this.position = getRandomStartPosition(1000);

    // Stats
    this.speed = random(this.minSpeed, this.maxSpeed);
    this.size = map(
      this.speed,
      this.minSpeed,
      this.maxSpeed,
      this.maxSize,
      this.minSize
    );
    this.health = floor(
      map(this.size, this.minSize, this.maxSize, this.minHP, this.maxHP + 1)
    );

    // color mapping
    this.r = 0;
    this.g = map(this.speed, this.minSpeed, this.maxSpeed, 93, 33);
    this.b = map(this.speed, this.minSpeed, this.maxSpeed, 107, 147);
  }

  update() {
    this.move();
    this.show();
  }

  move() {
    if (
      this.position.x < 50 ||
      this.position.x > width - 50 ||
      this.position.y < 50 ||
      this.position.y > height - 50
    ) {
      // Calculate the direction towards the target
      let direction = p5.Vector.sub(player.position, this.position);

      // Set the magnitude of the velocity to the constant speed
      direction.setMag(this.speed);

      // Update the position based on velocity
      this.position.add(direction);
    }
    else {
      this.shoot();
    }
  }
  
  shoot() {
    if (this.fireCounter++ == this.fireRate) {
      sound1.play();
      bullets.push(
        new Bullet(
          this.position.x,
          this.position.y,
          createVector(player.position.x, player.position.y),
          4,
          "Player"
        )
      );
      this.fireCounter = 0;
    }
  }

  isTouching(other) {
    return (
      dist(
        other.position.x,
        other.position.y,
        this.position.x,
        this.position.y
      ) <
      (this.size + other.size) / 2
    );
  }

  show() {
    noStroke();
    fill(this.r, this.g, this.b);
    ellipse(this.position.x, this.position.y, this.size, this.size);

    this.healthBar();
  }

  healthBar() {
    fill(255, 0, 0);
    rect(this.position.x - 15, this.position.y - this.size / 2 - 8, 30, 5);
    fill(0, 255, 0);
    rect(
      this.position.x - 15,
      this.position.y - this.size / 2 - 8,
      map(this.health, 0, this.maxHP, 0, 30),
      5
    );
  }
}

function getRandomStartPosition(variation) {
  let side = floor(random(4));

  switch (side) {
    // LEFT
    case 0:
      return createVector(random(-50-variation), random(height));
    // TOP
    case 1:
      return createVector(random(width), random(-50-variation));
    // RIGHT
    case 2:
      return createVector(random(width, width + 50+variation), random(height));
    // BOTTOM
    default:
      return createVector(random(width), random(height, height + 50+variation));
  }
}
