let playerDirection;

class Player {
  constructor() {
    this.position = createVector(width / 2, height / 2);
    this.size = 20;
    this.speed = 1.5;
    this.type = "Player";
  }

  // Calls other functions
  update() {
    this.show();
    this.move();
  }

  shoot() {
    sound.play();
    bullets.push(
      new Bullet(
        this.position.x,
        this.position.y,
        createVector(mouseX, mouseY),
        10,
        "Enemy"
      )
    );
  }

  // PLAYER MOVEMENT
  move() {
    playerDirection.setMag(this.speed);
    this.position.add(playerDirection);
  }

  // Displays object
  show() {
    fill(0);
    noStroke();
    circle(this.position.x, this.position.y, this.size);
  }
}

function keyPressed() {
  // Handle key presses for player movement
  if (keyCode === UP_ARROW || keyCode === 87) {
    playerDirection.y = -1;
  } else if (keyCode === DOWN_ARROW || keyCode === 83) {
    playerDirection.y = 1;
  } else if (keyCode === LEFT_ARROW || keyCode === 65) {
    playerDirection.x = -1;
  } else if (keyCode === RIGHT_ARROW || keyCode === 68) {
    playerDirection.x = 1;
  }
}
let uses = 3;

function keyReleased() {
  // Handle key presses for player movement
  if (keyCode === UP_ARROW || keyCode === 87) {
    playerDirection.y = 0;
  } else if (keyCode === DOWN_ARROW || keyCode === 83) {
    playerDirection.y = 0;
  } else if (keyCode === LEFT_ARROW || keyCode === 65) {
    playerDirection.x = 0;
  } else if (keyCode === RIGHT_ARROW || keyCode === 68) {
    playerDirection.x = 0;
  } else if (keyCode === 32 && uses != 0) {
    boom = new Boom(
      player.position.x,
      player.position.y,
      player.size,
      uses
    );
    uses--;
  }
}

function shooting() {
  count++;
  if (keyIsPressed) {
    if (keyCode == 90)
      if (count > rateOfFire) {
        player.shoot();
        count = 0;
      }
  }
  if (mouseIsPressed) {
    if (count > rateOfFire) {
      player.shoot();
      count = 0;
    }
  }
}
