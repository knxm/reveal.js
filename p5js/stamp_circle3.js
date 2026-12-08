let maxCount = 10;
let x = [];
let y = [];
let currentCount = 0;

function setup() {
  createCanvas(400, 400);
  fill(0);
  textSize(24);
}

function draw() {
  background(204);
  for (let i = 0; i < currentCount; i++) {
    text("x[" + i + "]=" + x[i].toFixed(1), 10, 30 * (i + 1));
    text("y[" + i + "]=" + y[i].toFixed(1), 210, 30 * (i + 1));
  }
}

function mousePressed() {
  if (currentCount < maxCount) {
    x[currentCount] = mouseX;
    y[currentCount] = mouseY;
    currentCount++;
  }
}

function keyPressed() {
  currentCount = 0;
}

function touchStarted() {
  if (currentCount < maxCount) {
    x[currentCount] = mouseX;
    currentCount++;
  }
}

function touchMoved() {
  currentCount = 0;
}
