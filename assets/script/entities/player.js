import { Inventory } from "./inventory.js";
import { Weapon } from "./weapon.js";

export class Player {
    constructor(targetEl, game, input, bottomBound, rightBound, gameManager) {
        this.targetEl = targetEl;
        this.game = game;
        this.input = input;
        this.x = window.innerWidth / 2;
        this.y = window.innerHeight - 200;
        this.width = 100;
        this.height = 100;
        this.leftBound = 0;
        this.rightBound = rightBound - this.width;
        this.topBound = 0;
        this.bottomBound = bottomBound;
        this.gameManager = gameManager;

        this.mouseX = 0;
        this.mouseY = 0;

        this.speed = 500;
        this.verticalSpeed = 0.75;
        this.el = this.#init();
        this.alive = true;
        this.weapon = new Weapon(targetEl, this);
        this.inventory = new Inventory(targetEl, this)
    }

    updateBound(bottomBound, rightBound) {
        this.bottomBound = bottomBound - this.height;
        this.rightBound = rightBound - this.width;
        this.weapon.updateBound(bottomBound, rightBound)
    }

    updateMouse(x, y) {
        this.mouseX = x;
        this.mouseY = y;
    }

    #init() {
        let el = document.createElement("div");
        el.setAttribute("id", "player");
        el.style.top = this.y + "px";
        el.style.left = this.x + "px";
        el.style.width = this.width + "px";
        el.style.height = this.height + "px";
        el.classList = "sprite";
        this.targetEl.append(el);
        return el;
    }

    die(killer) {
        this.alive = false;
        this.el.setAttribute("id", "dead");
        this.gameManager.die(killer);
    }

    update(deltaTime) {
        if (!this.alive) return;
        if (this.input.keys.a) {
            this.x -= deltaTime * this.speed;
        }
        if (this.input.keys.d) {
            this.x += deltaTime * this.speed;
        }
        if (this.input.keys.ArrowUp || this.input.keys.w) {
            this.y -= deltaTime * this.speed * this.verticalSpeed;
        }
        if (this.input.keys.ArrowDown || this.input.keys.s) {
            this.y += deltaTime * this.speed * this.verticalSpeed;
        }

        if ((this.input.keys[" "] || this.input.keys["f"] || this.input.keys["leftclick"]) && this.weapon.shootTimer > this.weapon.shootCooldown) {
            const multipliers = this.game.upgradesManager.getMultipliers();
            console.log(multipliers);
            this.weapon.shootCooldown = 0.3 * multipliers.weaponShootSpeed;
            console.log(this.weapon.shootCooldown)

            // const dX = this.mouseX - this.weapon.x;
            // const dY = -(this.mouseY - this.weapon.y);
            // const dZ = Math.sqrt(dX ** 2 + dY ** 2);

            // const xRad = dX / dZ;
            // const yRad = dY / dZ;

            this.weapon.shoot();
            // this.x -= xRad * deltaTime * this.weapon.recoil;
            // this.y += yRad * deltaTime * this.weapon.recoil;
        }

        if (this.x >= this.rightBound) {
            this.x = this.rightBound;
        } else if (this.x <= this.leftBound) {
            this.x = this.leftBound;
        }
        if (this.y >= this.bottomBound) {
            this.y = this.bottomBound;
        } else if (this.y <= this.topBound) {
            this.y = this.topBound;
        }

        // const dX = this.mouseX - this.x;
        // const dY = (this.mouseY - this.y);
        // const dZ = Math.sqrt(dX ** 2 + dY ** 2);

        // const xRad = dX / dZ;
        // const yRad = dY / dZ;
        // const moveAngleRad = Math.atan2(yRad, xRad);
        // const spriteAngleRad = moveAngleRad + Math.PI / 2;
        // const spriteAngleDeg = spriteAngleRad * (180 / Math.PI);

        this.el.style.transform = `rotate(${360 - this.weapon.currentAngle + 90}deg)`;
        // this.weapon.el.style.transform = `rotate(${spriteAngleDeg}deg)`;

        this.weapon.update(deltaTime);
    }

    draw() {
        this.el.style.top = this.y + "px";
        this.el.style.left = this.x + "px";
        this.weapon.draw();
    }
}