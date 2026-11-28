class PuzzlePiece {
  constructor(x, y, size, sx, sy, puzzle) {
    this.x = x;
    this.y = y;
    this.sx = sx;
    this.sy = sy;
    this.size = size;
    this.puzzle = puzzle;
    this.dragging = false;
    this.locX = 0;
    this.locY = 0;
    this.tx = sx + 250;
    this.ty = sy + 50;
    this.isCorrect = false;
  }
  
  clicked(x,y) {
    if (x > this.x && x < this.x + this.size && y > this.y && y < this.y+this.size) {
      this.dragging = true;
      cursor('grabbing');
      
      // Location clicked on puzzle piece
      this.locX = x - this.x;
      this.locY = y - this.y;
      
      // get the position of the current object in the pieces array and then remove it
      pieces.splice(pieces.indexOf(this),1);
      // add back to array in last position
      pieces.push(this);
      
      
    }
    return this.dragging;
  }
  
  move(x,y) {
    if (this.dragging) {
      this.x = x - this.locX;
      this.y = y - this.locY;
    }
  }
  
  selfDelete() {
    
  }
  
  check() {
    this.dragging = false;
    cursor('grab');
    // check if in target loc
    
    if (abs(this.tx - this.x) < this.size/5 && abs(this.ty - this.y) < this.size/5) {
      this.isCorrect = true;
      this.x = this.tx;
      this.y = this.ty;
      }
    else
      this.isCorrect = false;
  }

  show() {
    if (this.dragging) {
      fill(0, 200);
      noStroke();
      rect(this.x+5,this.y+5,this.size,this.size)
    }
    image(
      this.puzzle,
      this.x,
      this.y,
      this.size,
      this.size,
      this.sx,
      this.sy,
      this.size,
      this.size
    );
  }
}
