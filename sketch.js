let coloursArray = ["#fae317", "#f50f0f", "#0d7fbe", "#f3f3f3", "#000000"];

let canvasSize = 800;
let numberOfCells = 20;
let cellSize = canvasSize / numberOfCells;

let possibleSizes = [
  cellSize,
  cellSize,
  cellSize,
  cellSize * 2,
  cellSize * 3,
  cellSize * 4
//   cellSize repeated 3 times, so probability chosen higher
]

function preload() {}

function setup() {
  createCanvas(canvasSize, canvasSize);
  
  noLoop();
}

function draw() {
  strokeWeight(5);
  
  background(220);
  
  let y = 0;
  while(y < canvasSize) {
    let height = random(possibleSizes);
    if(y + height > canvasSize) height = canvasSize - y;
    let x = 0;
    while(x < canvasSize) {
      
      const cellColour = random(coloursArray);
      fill(cellColour);
      
      let width = random(possibleSizes);
      if(x + width > canvasSize) width = canvasSize - x;
      
      rect(x, y, width, height);
      
      x = x + width;
    }
    y = y + height;
  }
}