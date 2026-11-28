class PuzzlePiece {
  constructor(x, y, size, sx, sy, puzzle) {
    this.x = x;
    this.y = y;
    this.sx = sx;
    this.sy = sy;
    this.size = size;
    this.puzzle = puzzle;
  }

  show() {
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
