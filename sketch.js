let positionX = 200;
let positionY = 200;
let speed;
let speedY;
let boundariesTop = 400;
let boundariesBottom = 0;
let boundariesRight = 400;
let boundariesLeft = 0;
let ballSize = 50;
let ballDirectionX = 1;
let ballDirectionY = 1;
let ballFill;
let ballStroke;
let ballOpacity;

function setup() {
  createCanvas(400, 400);
  speed = random (2, 5)
  speedY = random (2, 5)
}

function draw() {
  //horizontal condition
  if (positionX >= boundariesRight - ballSize/2|| positionX <= boundariesLeft + ballSize/2) {
    ballDirectionX *= -1;
  }
  //vertical condition 
  if(positionY >= boundariesTop - ballSize/2|| positionY <= boundariesBottom + ballSize/2){
    ballDirectionY = ballDirectionY * -1
  }

positionX = positionX + ballDirectionX * speed + random (-10, 10)
positionY = positionY + ballDirectionY * speedY + random (-10, 10)


if(mouseIsPressed){
  ballFill = 0
  ballStroke = 0
  ballSize = random(10, 25)
  ballOpacity = 255
} else {
  ballFill = random(255)
  ballStroke = random(255) 
  ballSize = 50
  ballOpacity = random(50, 255)
}

fill(ballFill, ballOpacity);
stroke(ballStroke)
circle(positionX, positionY, ballSize)
  
}
