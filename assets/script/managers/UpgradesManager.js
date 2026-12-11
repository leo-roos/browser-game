import { Upgrade } from "../entities/upgrade.js";

export class UpgradesManager {
    #upgradeList = [
        new Upgrade(
            "weapon-shoot-speed",
            "Weapon Shoot Speed",
            "Shoot 20% faster each level!",
            5,
            1.5,
            0,
            5,
            { weaponShootSpeed: 0.2 },
            "c",
        )
    ];
    
    constructor(targetEl, game) {
        this.targetEl = targetEl;
        this.game = game;
        this.upgrades = [];
        this.#upgradeList.forEach(upgrade => {
            this.upgrades.push(upgrade);
        });

        this.el = this.#init();
    }

    #init() {
        let container = document.createElement("div");
        container.setAttribute("id", "upgrades-container");
        let upgrades = document.createElement("div");
        upgrades.setAttribute("id", "upgrades");
        container.append(upgrades);

        this.upgrades.forEach(upgrade => {
            upgrades.innerHTML += `
                <div class="item">
                    <div class="name">${upgrade.label}</div>
                    <div class="description">${upgrade.description}</div>
                    <div class="price">${upgrade.getPrice()}</div>
                    <div class="level">${upgrade.level} / ${upgrade.maxLevel}</div>
                    <button class="buy">Buy (${upgrade.key})</button>
                </div>
            `;
            upgrade.itemEl = upgrades.lastElementChild;
            upgrade.nameEl = upgrade.itemEl.querySelector(".name");
            upgrade.descriptionEl = upgrade.itemEl.querySelector(".description");
            upgrade.priceEl = upgrade.itemEl.querySelector(".price");
            upgrade.levelEl = upgrade.itemEl.querySelector(".level");
            upgrade.buyButton = upgrade.itemEl.querySelector(".buy");
        });

        this.targetEl.append(container);
        return upgrades;
    }

    update(deltaTime) {
        this.upgrades.forEach(upgrade => {
            if(this.game.input.keys[upgrade.key]) {
                console.log("oh no")
                upgrade.addLevel();
            }
        });
    }

    draw() {
        this.upgrades.forEach(upgrade => {
            upgrade.nameEl.textContent = upgrade.label;
            upgrade.descriptionEl.textContent = upgrade.description;
            upgrade.priceEl.textContent = upgrade.price;
            upgrade.levelEl.textContent = `${upgrade.level} / ${upgrade.maxLevel}`;
        });
    }

    getMultipliers() {
        const multipliers = {};
        this.upgrades.forEach(upgrade => {
            const multiplier = upgrade.getMultiplier();
            console.log(multiplier);
        });
        return multipliers;
    }
}