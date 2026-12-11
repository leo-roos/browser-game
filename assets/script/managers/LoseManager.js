export class LoseManager {
    constructor(targetEl, game) {
        this.targetEl = targetEl;
        this.game = game;

        this.el = this.#init();
    }

    #init() {
        let el = document.createElement("div");
        el.setAttribute("id", "you-lost-container");
        el.classList.add("hidden");
    
        this.targetEl.append(el);
        return el;
    }
    
    die(killer) {
        let circleEl = document.createElement("div");
        circleEl.setAttribute("id", "circle-killer");
        let circleMultiplier = 2;
        circleEl.style.left = killer.x - killer.width * circleMultiplier/4 + "px";
        circleEl.style.top = killer.y- killer.height * circleMultiplier/4 + "px";
        circleEl.style.width = killer.width * circleMultiplier + "px";
        circleEl.style.height = killer.height * circleMultiplier + "px";
        this.targetEl.append(circleEl);

        this.el.innerHTML = `
            <div class="you-lost">
                <div class="title">You Lost!</div>
                <div class="stats">
                    <div class="score">Score: 10</div>
                    <div class="survived-time">You survived for ${Math.floor(this.game.scoreManager.timer)} seconds!</div>
                    <div class="coins">Coins: ${this.game.player.inventory.get("coins").value}</div>
                </div>
                <div class="actions">
                    <button class="go-back">Go back</button>
                    <button class="start-again">Restart</button>
                </div>
            </div>
        `;
        this.el.classList.remove("hidden");
        const startAgain = this.el.querySelector(".you-lost .actions .start-again");
        startAgain.addEventListener("click", () => {
            this.game.restart();
        })
    }
}