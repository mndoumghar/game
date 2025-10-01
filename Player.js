export default class Player {
  rightPressed = false;
  leftPressed = false;

  constructor(container, velocity) {
    this.container = container;
    this.velocity = velocity;

    // logical size/position (same as before)
    this.width = 50;
    this.height = 48;
    this.x = (600 / 2) - (this.width/2); // if you used container width 600
    this.y = 600 - 100;

    // create DOM element
    this.el = document.createElement('img');
    this.el.src = "images/player.png";
    this.el.style.position = "absolute";
    this.el.style.width = this.width + "px";
    this.el.style.height = this.height + "px";
    this.el.style.left = this.x + "px";
    this.el.style.top = this.y + "px";
    this.el.style.userSelect = "none";
    this.el.style.pointerEvents = "none"; // so it doesn't block input
    this.container.appendChild(this.el);

    // keyboard handlers (same idea as before)
    document.addEventListener("keydown", (e) => {
      if (e.code === "ArrowRight") this.rightPressed = true;
      if (e.code === "ArrowLeft") this.leftPressed = true;
    });
    document.addEventListener("keyup", (e) => {
      if (e.code === "ArrowRight") this.rightPressed = false;
      if (e.code === "ArrowLeft") this.leftPressed = false;
    });
  }

  update() {
    if(this.rightPressed) this.x += this.velocity;
    if(this.leftPressed) this.x -= this.velocity;

    // clamp
    this.x = Math.max(0, Math.min(600 - this.width, this.x));

    // reflect to DOM
    this.el.style.left = Math.round(this.x) + "px";
    // if you want smooth transforms: use transform
    // this.el.style.transform = `translate(${Math.round(this.x)}px, ${this.y}px)`;
  }

  // when destroyed:
  destroy() {
    this.el.remove();
  }
}
