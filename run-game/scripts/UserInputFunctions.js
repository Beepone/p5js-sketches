function keyPressed() {
  // if (keyCode == 65 || keyCode == 37) moveLeft = true;
  // else if (keyCode == 68 || keyCode == 39) moveRight = true;
  // W = 87, A = 65, S = 83, D = 68
  if (keyCode == 87 || keyCode == UP_ARROW) moveUp = true;
  else if (keyCode == 83 || keyCode == DOWN_ARROW) moveDown = true;
}

function keyReleased() {
  // if (keyCode == 65 || keyCode == 37) moveLeft = false;
  // else if (keyCode == 68 || keyCode == 39) moveRight = false;
  // // W = 87, A = 65, S = 83, D = 68
  if (keyCode == 87 || keyCode == UP_ARROW) {
    moveUp = false;
    canJump = false;
  } else if (keyCode == 83 || keyCode == DOWN_ARROW) moveDown = false;
}

function mousePressed() {
  activated = true;
}
