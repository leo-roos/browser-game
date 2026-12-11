import { Player } from "../entities/player.js";
import { InputManager } from "../input.js";
import { CollisionManager } from "./CollisionManager.js";
import { EnemyManager } from "./EnemyManager.js";
import { LoseManager } from "./LoseManager.js";
import { ScoreManager } from "./ScoreManager.js";
import { UpgradesManager } from "./UpgradesManager.js";
export class GameManager {
    constructor(targetEl) {
        this.input = new InputManager(targetEl);
        this.targetEl = targetEl;
        this.deltaTime = 0;
        this.lastTime = 0;
        this.isRunning = true;
        this.frameRequest = null;
        
        this.bottomBound = window.innerHeight;
        this.rightBound = window.innerWidth;

        this.mouseX = 0;
        this.mouseY = 0;
        this.#init();

        this.scoreManager = new ScoreManager(targetEl);
        this.player = new Player(targetEl, this, this.input, this.bottomBound, this.rightBound, this);
        this.enemyManager = new EnemyManager(targetEl, this.player, this.scoreManager, this.bottomBound, this.rightBound);
        this.collisionManager = new CollisionManager(targetEl, this.player, this.enemyManager, this.bottomBound, this.rightBound);
        this.upgradesManager = new UpgradesManager(targetEl, this);
        this.updateBound(this.bottomBound, this.rightBound);

        this.scoreManager.enemyManager = this.enemyManager;
        this.loseManager = new LoseManager(this.targetEl, this)
    }

    #init() {
        this.start();
    }

    die(killer) {
        this.isRunning = false;
        this.loseManager.die(killer);
    }

    start() {
        this.loop = requestAnimationFrame((t) => this.#gameLoop(t));
    }

    #gameLoop(currentTime) {
        if (!this.isRunning) return;
        this.deltaTime = (currentTime - this.lastTime) / 1000;
        this.update(this.deltaTime);
        this.draw();

        this.lastTime = currentTime;
        this.loop = requestAnimationFrame((t) => this.#gameLoop(t));
    }

    updateBound(bottomBound, rightBound) {
        this.bottomBound = bottomBound;
        this.rightBound = rightBound;

        this.enemyManager.updateBound(this.bottomBound, this.rightBound)
        this.collisionManager.updateBound(this.bottomBound, this.rightBound)
        this.player.updateBound(this.bottomBound, this.rightBound)
    }

    updateMouse(x, y) {
        this.mouseX = x;
        this.mouseY = y;
        this.player.updateMouse(this.mouseX, this.mouseY)
    }

    update(deltaTime) {
        this.upgradesManager.update(deltaTime);
        this.scoreManager.update(deltaTime);
        this.player.update(deltaTime);
        this.enemyManager.update(deltaTime);
        this.collisionManager.checkCollision();
    }

    draw() {
        this.upgradesManager.draw();
        this.scoreManager.draw();
        this.player.draw();
        this.enemyManager.draw();
    }
}