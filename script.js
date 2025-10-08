const canvas = document.getElementById("dots");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
const numberOfColumns = 8;  // how many vertical lines
const spacingY = 60;        // vertical gap between dots

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.baseY = y;
    this.size = 4;
    this.speed = Math.random() * 0.5 + 0.2; // slow float
    this.offset = Math.random() * 50; // different start
  }
  update() {
    // smooth floating effect
    this.y = this.baseY + Math.sin(Date.now() * 0.002 + this.offset) * 10;
  }
  draw() {
    ctx.fillStyle = "#00f2fe";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function init() {
  particlesArray = [];
  const columnSpacing = canvas.width / (numberOfColumns + 1);

  for (let c = 1; c <= numberOfColumns; c++) {
    let x = c * columnSpacing;
    for (let y = spacingY; y < canvas.height; y += spacingY) {
      particlesArray.push(new Particle(x, y));
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}

init();
animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  init();
});

