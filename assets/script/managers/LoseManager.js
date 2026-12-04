export class LoseManager {
    constructor(targetEl, game) {
        this.targetEl = targetEl;
        this.game = game;

        this.el = this.#init();
    }

    #init() {
        let el = document.createElement("div");
        el.setAttribute("id", "you-lost-container");
        el.innerHTML = `
            <div class="you-lost">
                <div class="title">You Lost!</div>
                <div class="stats">
                    <div class="score">Time: 10 seconds</div>
                    <div class="score">Score: 10</div>
                </div>
            </div>
            <div class="background">
                <div class="text">M</div>
            </div>
        `;
    
        this.targetEl.append(el);
        return el;
    }
}