class Player {
  constructor(img, x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.sx = 0;
    this.sy = 0;
    this.sw = w;
    this.sh = h;
    this.xspeed = 0;
    this.yspeed = 0;
    this.img = img;
    this.animSpeed = 6;
    this.animCount = 0;
  }

  show() {
    if(!jumping) {
      image(this.img, this.x, this.y, this.w, this.h, this.sx, this.sy, this.sw,this.sh);
      if (this.animCount >= this.animSpeed) {
        this.animCount = 0;
        if(this.sx == this.sw*5)
          this.sx = 0;
        else
          this.sx += this.sw;
      }
      this.animCount++;
    }
    else {
      image(this.img, this.x, this.y, this.w, this.h, 0, 0,128 ,128);
    }
    
    
  }

  playerInput() {
    this.y += this.yspeed;
    this.checkOffScreen();
    if (moveUp && canJump) {
      if (!jumping) this.yspeed -= 11;
      this.yspeed -= 0.5;
      if (this.y < height/3) {
        canJump = false;
      }
    }
    if (moveDown) this.yspeed += 1;
    this.yspeed += gravity;
  }

  checkOffScreen() {
    if (this.x < 0 - this.w / 2) this.x = width + this.w / 2;
    else if (this.x > width + this.w / 2) this.x = 0 - this.w / 2;
    // if you hit bottom
    if (this.y > (height*0.89) - this.h) {
      this.y = (height*0.89) - this.h
      jumping = false;
      canJump = true;
      //cut speed
      this.yspeed = 0;
    }
    else
      jumping = true;
    
    
    // if (this.y < 0 - this.h / 2) this.y = height + this.h / 2;
    // else if (this.y > height + this.h / 2) this.y = 0 - this.h / 2;
  }
}