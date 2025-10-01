import EnemyController from "./EnemyController.js";
import Player from "./Player.js";
import BulletController from "./BulletController.js";

const container = document.getElementById("game");

const enemyController = new EnemyController(container);
const playerBulletController = new BulletController(container, 10, "red");
const enemyBulletController = new BulletController(container, 5, "white");
const player = new Player(container, 3, playerBulletController);

// game loop (same)
function loop(){
  // update controllers
  player.update();
  playerBulletController.update();
  enemyController.update();
  enemyBulletController.update();

  // collisions (same)
  requestAnimationFrame(loop);
}
loop();
