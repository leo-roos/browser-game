import { Enemy } from "../entities/enemy.js";

export class EnemyManager {
    constructor(targetEl, player, scoreManager, bottomBound, rightBound) {
        this.targetEl = targetEl;
        this.player = player;
        this.enemies = [];
        this.spawnTimer = 0.40;
        this.spawnCounter = 0;
        this.scoreManager = scoreManager;

        this.bossNeeded = 10;
        this.bossAmount = 0;

        this.bottomBound = bottomBound;
        this.rightBound = rightBound;
    }

    addKill() {
        this.bossAmount += 1;
        if (this.bossAmount >= this.bossNeeded) {
            this.bossAmount = 0;

            let e = new Enemy(this.targetEl, this.player, true, this.bottomBound, this.rightBound);
            this.enemies.push(e);
        }
    }

    updateBound(bottomBound, rightBound) {
        this.bottomBound = bottomBound;
        this.rightBound = rightBound;

        this.enemies.forEach(enemy => {
            enemy.updateBound(bottomBound, rightBound);
        });
    }

    spawnEnemy() {
        let e = new Enemy(this.targetEl, this.player, false, this.bottomBound, this.rightBound);
        this.enemies.push(e);
    }

    update(deltaTime) {
        if (!this.player.alive) return;
        this.spawnCounter += deltaTime;
        if (this.spawnCounter > this.spawnTimer) {
            this.spawnEnemy();
            this.spawnCounter = 0;
        }
        for (let x = this.enemies.length - 1; x >= 0; x--) {
            this.enemies[x].update(deltaTime);
            if (this.enemies[x].health <= 0) {
                this.addKill();
                this.player.inventory.addKill(this.enemies[x].isBoss);
                this.scoreManager.addKill();

                this.enemies.splice(x, 1);
            }
        }
    }

    draw() {
        for (let x = this.enemies.length - 1; x >= 0; x--) {
            this.enemies[x].draw();
        }
    }
}