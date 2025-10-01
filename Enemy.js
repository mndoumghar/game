export default class Enemy {
  constructor(container, x, y, width=40, height=32, src="images/enemy.png") {
    this.container = container;
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.alive = true;

    this.el = document.createElement('img');
    this.el.src = src;
    this.el.style.position = "absolute";
    this.el.style.width = this.width + "px";
    this.el.style.height = this.height + "px";
    this.el.style.left = this.x + "px";
    this.el.style.top = this.y + "px";
    this.el.style.pointerEvents = "none";
    this.container.appendChild(this.el);
  }

  update(dx, dy) {
    this.x += dx;
    this.y += dy;
    this.el.style.left = Math.round(this.x) + "px";
    this.el.style.top = Math.round(this.y) + "px";
  }

  shoot() {
    // Call bullet controller to create bullet DOM element
  }

  destroy() {
    this.el.remove();
    this.alive = false;
  }
}
