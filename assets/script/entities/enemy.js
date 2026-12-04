export class Enemy {
    constructor(targetEl, player, isBoss = false, bottomBound, rightBound) {
        this.targetEl = targetEl;
        this.player = player;
        this.x = 0;
        this.y = 0;
        this.width = 50;
        this.height = 50;
        this.speed = 150;
        this.health = 1;
        this.isBoss = isBoss;

        if (this.isBoss) {
            this.width = 100;
            this.height = 100;
            this.speed = 50;
            this.health = 5;
        }
        this.maxHealth = this.health;

        // this.margin = 50 + Math.floor(Math.random() * 50);

        this.bottomBound = bottomBound;
        this.rightBound = rightBound;

        this.directionCooldown = 2,
        this.directionTimer = 0;
        this.direction = 0;

        this.el = this.#init();
    }

    updateBound(bottomBound, rightBound) {
        this.bottomBound = bottomBound - this.height;
        this.rightBound = rightBound - this.width;
    }

    #init() {
        this.spawnPosition = Math.floor(Math.random()*4);
        if(this.spawnPosition == 0 || this.spawnPosition == 2) {
            this.y = Math.random() * this.bottomBound + this.height;
        } else if(this.spawnPosition == 1 || this.spawnPosition == 3) {
            this.x = Math.random() * this.rightBound + this.width;
        }
        
        if(this.spawnPosition == 0) {
            this.x = 0 - this.width;
        } else if (this.spawnPosition == 1) {
            this.y = this.bottomBound + this.height;
        } else if (this.spawnPosition == 2) {
            this.x = this.rightBound + this.width;
        } else if (this.spawnPosition == 3) {
            this.y = 0 - this.height;
        }

        // this.y = 281;
        // this.x = 226;

        let el = document.createElement("div");
        el.id = "enemy";
        el.style.top = this.y + "px";
        el.style.left = this.x + "px";
        el.style.width = this.width + "px";
        el.style.height = this.height + "px";
        if (this.maxHealth > 1) {
            el.innerHTML = `<div id="health">${this.health}/${this.maxHealth}</div>`;
            this.healthEl = el.querySelector("#health");
        }
        el.style.zIndex = this.maxHealth;

        this.targetEl.append(el);
        return el;
    }

    kill() {
        this.health--;
        if (this.health <= 0) {
            this.el.remove();
        }
    }

    update(deltaTime) {
        const distancePlayer = Math.hypot(this.x - this.player.x, this.y - this.player.y);
        if (distancePlayer < this.player.width * 2.0) {
            this.el.classList = "close";
        } else if (distancePlayer < this.player.width * 3.5) {
            this.el.classList = "nearby";
        } else {
            this.el.classList = "";
        }
        const dX = this.player.x - this.x;
        const dY = this.player.y - this.y;
        const dZ = Math.sqrt(dX ** 2 + dY ** 2);

        const xRad = dX / dZ;
        const yRad = dY / dZ;

        this.x += xRad * deltaTime * this.speed;
        this.y += yRad * deltaTime * this.speed;
        
        // this.x -= Math.cos(enemyAngleRad) * deltaTime * this.speed;
        // this.y -= Math.sin(enemyAngleRad) * deltaTime * this.speed;

        // if (Math.abs(this.x - this.player.x) > 10) {
        //     if(this.x > this.player.x) {
        //         this.x -= deltaTime * this.speed;
        //     } else {
        //         this.x += deltaTime * this.speed;
        //     }
        // }

        // if (Math.abs(this.y - this.player.y) > 10) {
        //     if(this.y > this.player.y) {
        //         this.y -= deltaTime * this.speed;
        //     } else {
        //         this.y += deltaTime * this.speed;
        //     }
        // }
    }

    draw() {
        this.el.style.top = this.y + "px";
        this.el.style.left = this.x + "px";

        if (this.maxHealth > 1) {
            this.healthEl.innerHTML = `
                ${this.health}/${this.maxHealth}
            `;
        }
    }
}