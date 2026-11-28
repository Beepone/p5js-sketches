var momo;
var pieces = [];
var pieceSize;
var pieceCount;

var easy = 125,
  medium = 50,
  hard = 25,
  impossible = 10;

function preload() {
  momo = loadImage("assets/puzzle image.png");
}

function setup() {
  createCanvas(1000, 500);
  instantiateImage(easy);
}

function draw() {
  background(220);
  for (var i = 0; i < pieces.length; i++) {
    pieces[i].show();
  }
}

// ~~~~~~~~~~~~~~~~~ //
// ~~~~FUNCTIONS~~~~ //
// ~~~~~~~~~~~~~~~~~ //

function instantiateImage(difficulty) {
  pieceSize = difficulty;
  pieceCount = height / pieceSize;
  var z = 0;
  for (var x = 0; x < pieceCount; x++) {
    for (var y = 0; y < pieceCount; y++) {
      pieces[z++] = new PuzzlePiece(
        random(width / 2 - pieceSize),
        random(height - pieceSize),
        pieceSize,
        x * pieceSize,
        y * pieceSize,
        momo
      );
    }
  }
}
