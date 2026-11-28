var momo;
var playArea;
var pieces = [];
var pieceSize;
var pieceCount;
var numberCorrect = 0;
var solved = false;

var difficulty;
var setUp = true;
var play = false;

// Difficulty settings TODO: implement way to select difficulty
var easy = 125,
  medium = 50,
  hard = 25,
  impossible = 10;

function preload() {
  momo = loadImage("assets/EmpAnt.jpg");
  playArea = loadImage("assets/Puzzle_Background.jpg");
}

function setup() {
  createCanvas(800, 600);
  // Instantiate image with chosen difficulty

  cursor("default");
}

function draw() {
  if (!play) optionsScene();

  if (play) {
    if (setUp) {
      cursor("grab");
      instantiateImage(difficulty);
      setUp = false;
      }
    playScene();
  }

  // Loop though pieces and show each
  for (var i = 0; i < pieces.length; i++) {
    pieces[i].show();
  }
}

// ~~~~~~~~~~~~~~~~~~ //
// ~~~~~~SCENES~~~~~~ //
// ~~~~~~~~~~~~~~~~~~ //

function optionsScene() {
  fill(0);
  background(255);
  textSize(60);
  textAlign(CENTER, BASELINE);
  text("Puzzle Party", width / 2, height / 6);

  fill(0, 255, 0);
  textSize(30);
  // CURSOR HOVER
  if (!play && mouseX > 350 && mouseX < 450 && mouseY > 220 && mouseY < 260)
    cursor("grab");
  else if (
    !play &&
    mouseX > 350 &&
    mouseX < 450 &&
    mouseY > 270 &&
    mouseY < 310
  )
    cursor("grab");
  else if (
    !play &&
    mouseX > 350 &&
    mouseX < 450 &&
    mouseY > 320 &&
    mouseY < 360
  )
    cursor("grab");
  else if (
    !play &&
    mouseX > 320 &&
    mouseX < 480 &&
    mouseY > 370 &&
    mouseY < 410
  )
    cursor("grab");
  else cursor("default");
  text("Easy", width / 2, 250);
  fill(0, 0, 255);
  text("Medium", width / 2, 300);
  fill(255, 255, 0);
  text("Hard", width / 2, 350);
  fill(255, 0, 0);
  text("Impossible", width / 2, 400);
}

function playScene() {
  image(playArea, 0, 0);

  // text
  textAlign(LEFT);
  fill(0);
  noStroke();
  textSize(28);
  text(numberCorrect, width - 285, height - 12);
}

// ~~~~~~~~~~~~~~~~~ //
// ~~~~FUNCTIONS~~~~ //
// ~~~~~~~~~~~~~~~~~ //

// Insantiate provided image at user chosen difficulty
function instantiateImage(difficulty) {
  pieceSize = difficulty;
  pieceCount = 500 / pieceSize;
  var z = 0;
  // Instantiate each puzzle piece
  for (var x = 0; x < pieceCount; x++) {
    for (var y = 0; y < pieceCount; y++) {
      // Constructor: RANDOM X, RANDOM Y, ...
      // ... SIZE OF EACH PIECE, SOURCE LOCATION X, '' Y, SOURCE IMAGE
      pieces[z++] = new PuzzlePiece(
        random(width - 560 - pieceSize),
        random(height - pieceSize),
        pieceSize,
        x * pieceSize,
        y * pieceSize,
        momo
      );
    }
  }
}

function mousePressed() {
  if (!play && mouseX > 350 && mouseX < 450 && mouseY > 220 && mouseY < 260) {
    difficulty = easy;
    play = true;
  } else if (
    !play &&
    mouseX > 350 &&
    mouseX < 450 &&
    mouseY > 270 &&
    mouseY < 310
  ) {
    difficulty = medium;
    play = true;
  } else if (
    !play &&
    mouseX > 350 &&
    mouseX < 450 &&
    mouseY > 320 &&
    mouseY < 360
  ) {
    difficulty = hard;
    play = true;
  } else if (
    !play &&
    mouseX > 350 &&
    mouseX < 450 &&
    mouseY > 370 &&
    mouseY < 410
  ) {
    difficulty = impossible;
    play = true;
  }
  for (var i = pieces.length - 1; i >= 0; i--)
    if (pieces[i].clicked(mouseX, mouseY)) break;
}

function mouseDragged() {
  for (var i = 0; i < pieces.length; i++) pieces[i].move(mouseX, mouseY);
}

function mouseReleased() {
  numberCorrect = 0;
  for (var i = 0; i < pieces.length; i++) {
    pieces[i].check(mouseX, mouseY);
    if (pieces[i].isCorrect) numberCorrect++;
  }
  if (numberCorrect == pieces.length && play) {
    puzzleSolved();
  }
}

function puzzleSolved() {
  play = false;
  setUp = true;
  for (var i = pieces.length; i > 0; i--)
    pieces.pop();
}
