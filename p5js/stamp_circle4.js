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
    ellipse(x[i], y[i], 20, 20);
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
