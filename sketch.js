// click and drag the mouse to view the cone from different angles.

function setup() {
  createCanvas(400, 400, WEBGL);
  describe('a white pyramid on a grey background');
  
  describe('a white box on a grey background');
}

function draw() {
  background(200);
  
  // enable orbiting with mouse 
  orbitControl();
  
  // draw the cone 
  // set its radius to 30 and height to 50 
  // set its detailX to 5
  cone(30, 50, 5)
  
  
   // Use HSL color.
  
  
}
