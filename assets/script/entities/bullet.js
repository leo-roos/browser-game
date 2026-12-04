export class Bullet {
    constructor(targetEl, player, weapon, shootAngle) {
        this.targetEl = targetEl;
        this.player = player;
        this.weapon = weapon;
        this.shootAngle = shootAngle;
        this.radians = this.shootAngle * (Math.PI / 180);
        this.cos = Math.cos(this.radians);
        this.sin = Math.sin(this.radians);

        this.width = 10;
        this.height = 50;

        const weaponCenterX = this.weapon.x + (this.weapon.width / 2);
        const weaponCenterY = this.weapon.y + (this.weapon.height / 2);
        this.x = weaponCenterX - (this.width / 2);
        this.y = weaponCenterY - (this.height / 2);

        this.speed = 750;
        
        this.el = this.#init();
    }

    #init() {
        let el = document.createElement("div");
        el.classList.add("bullet");
        el.classList.add("sprite");
        el.style.left = this.x + "px";
        el.style.top = this.y + "px";
        el.style.width = this.width + "px";
        el.style.height = this.height + "px";
        el.style.transform = `rotate(${360 - this.shootAngle + 90}deg)`;
        this.targetEl.append(el);
        return el;
    }

    delete() {
        this.el.remove();
    }

    update(deltaTime) {
        this.x += this.cos * deltaTime * this.speed;
        this.y -= this.sin * deltaTime * this.speed;
    }

    draw() {
        this.el.style.top = this.y + "px";
        this.el.style.left = this.x + "px";
    }
}