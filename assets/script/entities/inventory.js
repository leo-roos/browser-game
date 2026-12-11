export class Inventory {
    constructor(targetEl, player) {
        this.targetEl = targetEl;
        this.player = player;
        this.items = [
            {
                "name": "coins",
                "label": "Coins",
                "value": 0
            },
        ];

        this.el = this.#init();
        this.showItems();
        this.updateItems();
    }

    get(itemName) {
        return this.items.find((v) => v.name == itemName);
    }

    addKill(isBoss) {
        let coinsChance;
        let coinsAmount = 1;
        if(!isBoss) {
            coinsChance = Math.floor(Math.random() * 10);
        } else {
            coinsChance = 1;
            coinsAmount = 2;
        }
        
        coinsChance = 1;
        if (coinsChance == 1) {
            this.items.find((v) => v.name == "coins").value += coinsAmount;
            this.updateItems();
        }
    }

    #init() {
        let container = document.createElement("div");
        container.setAttribute("id", "inventory-container");
        let inventory = document.createElement("div");
        inventory.setAttribute("id", "inventory");
        container.append(inventory);
        this.targetEl.append(container);
        return inventory;
    }

    updateItems() {
        this.items.forEach(item => {
            let labelEl = item.element.querySelector(".name");
            labelEl.textContent = `${item.label}:`;

            let valueEl = item.element.querySelector(".value");
            valueEl.textContent = item.value;
        });
        
        [...this.items]
            .sort((a, b) => a.element.firstElementChild.textContent.localeCompare(b.element.firstElementChild.textContent))
            .forEach(node => this.el.appendChild(node.element));
    }

    showItems() {
        this.items.forEach(item => {
            let itemEl = document.createElement("div");
            itemEl.classList.add("item");
            itemEl.innerHTML = `
                <div class="name"></div>
                <div class="value"></div>
            `;
            item.element = itemEl;

            this.el.append(itemEl);
        });
    }
}