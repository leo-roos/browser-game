export class ScoreManager {
    constructor(targetEl) {
        this.targetEl = targetEl;
        this.kills = 0;
        this.timer = 0;
        this.enemyManager;

        this.el = this.#init();
    }

    #init() {
        const el = document.createElement("div");
        el.setAttribute("id", "scoring");
        el.innerHTML = `
            <div class="time-container">Time: <span id="time">0</span></div>
            <div class="kills-container">Kills: <span id="kills">0</span></div>
            <div class="boss-counter-container">Next Boss: <span id="boss-counter">5/10</span></div>
        `;
        
        this.timeEl = el.querySelector("#time");
        this.killsEl = el.querySelector("#kills");
        this.bossCounter = el.querySelector("#boss-counter");
        this.targetEl.append(el);
        return el;
    }

    addKill() {
        this.kills += 1;
    }

    update(deltaTime) {
        this.timer += deltaTime;
    }

    draw() {
        this.timeEl.textContent = Math.floor(this.timer) + " seconds";
        this.killsEl.textContent = this.kills;
        this.bossCounter.textContent = `${this.enemyManager.bossAmount}/${this.enemyManager.bossNeeded}`;
    }
}