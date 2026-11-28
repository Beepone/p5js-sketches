class Boom {
  constructor(x,y,w,h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.lifeSpan = 0;
  }

  explode() {
    this.w+=10;
    this.h+=10;
    this.show();
    return this.lifeSpan++;
  }

  show() {
    noFill();
    stroke('yellow');
    strokeWeight(5)
    ellipse(this.x,this.y,this.w,this.h);
  }
  
  isTouching(other) {
    return(
      dist(other.position.x,
           other.position.y,
           this.x,
           this.y) < 
      (other.w+this.w)/2 && 
      dist(other.position.x,
           other.position.y,
           this.x,
           this.y) > 
      ((other.w+this.w)/2) - 20
    );
  }
}