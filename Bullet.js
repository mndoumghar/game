export default class Bullet {
  constructor(container, x, y, speed = -5, color = "red") {
    this.container = container;
    this.x = x;
    this.y = y;
    this.width = 4;
    this.height = 12;
    this.speed = speed;

    this.el = document.createElement('div');
    this.el.style.position = "absolute";
    this.el.style.width = this.width + "px";
    this.el.style.height = this.height + "px";
    this.el.style.left = this.x + "px";
    this.el.style.top = this.y + "px";
    this.el.style.background = color;
    this.el.style.pointerEvents = "none";
    this.container.appendChild(this.el);
  }

  update() {
    this.y += this.speed;
    this.el.style.top = Math.round(this.y) + "px";
  }

  outOfBounds() {
    return this.y < -50 || this.y > 700;
  }

  destroy() {
    this.el.remove();
  }
}
