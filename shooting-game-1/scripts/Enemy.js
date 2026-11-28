class Enemy {
  constructor () {
    this.position = getRandomStartPosition();
    this.speed = random(0.35,1);
    this.w = map(this.speed,0.35,1,45,25);
    this.h = map(this.speed,0.35,1,45,25);
    
    this.health = floor(map(this.w,25,45,1,6));
    
    // color mapping
    this.r = 255
    this.g = map(this.speed,0.35,1,193,0)
    this.b = map(this.speed,0.35,1,94,0)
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
    return(
      dist(other.position.x,other.position.y,this.position.x,this.position.y) < (this.w + other.w)/2
    );
  }
  
  resetPos() {
    this.position = getRandomStartPosition();
    this.speed = random(0.35,1);
    this.w = map(this.speed,0.35,1,45,25);
    this.h = map(this.speed,0.35,1,45,25);
    
    this.health = floor(map(this.w,25,45,1,6));
    
    // color mapping
    this.r = 255
    this.g = map(this.speed,0.35,1,193,0)
    this.b = map(this.speed,0.35,1,94,0)
  }
  
  show() {
    noStroke();
    fill(this.r,this.g,this.b);
    ellipse(this.position.x,this.position.y,this.w,this.h);
    
    this.healthBar();
  }
  
  healthBar() {
    fill(255,0,0);
    rect(this.position.x-15,this.position.y-(this.h/2)-8, 30, 5);
    fill(0,255,0);
    rect(this.position.x-15,this.position.y-(this.h/2)-8, map(this.health, 0, 5, 0, 30), 5);
  }
}

function getRandomStartPosition() {
  let side = floor(random(4));
  
  switch(side) {
      // LEFT
    case 0:
      return createVector(random(-50),random(height));
      // TOP
    case 1:
      return createVector(random(width),random(-50));
      // RIGHT
    case 2:
      return createVector(random(width, width+50),random(height));
      // BOTTOM
    default:
      return createVector(random(width),random(height, height+50));
      
  }
}