class Background {
  constructor(img) {
    this.img = img;
    this.x = 0;
    this.y = 0;
    this.w = height * 3;
    this.h = height;
  }
  show() {
    if (this.x > this.w || this.x < -this.w) this.x = 0;
    //three versions of bg, one before, one on, one after

    // before
    image(this.img, this.x - this.w + 1, this.y, this.w, this.h);

    // middle
    image(this.img, this.x, this.y, this.w, this.h);

    // after
    image(this.img, this.x + this.w - 1, this.y, this.w, this.h);
  }
}
