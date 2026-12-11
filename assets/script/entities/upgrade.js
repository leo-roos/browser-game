export class Upgrade {
    constructor(name, label, description, price, priceMultiplier, level, maxLevel, multiplier, key) {
        this.name = name;
        this.label = label;
        this.description = description;
        this.price = price;
        this.priceMultiplier = priceMultiplier;
        this.level = level;
        this.maxLevel = maxLevel;
        this.multiplier = multiplier;
        this.key = key;
    }

    addLevel() {
        this.level++;
        if (this.level > this.maxLevel) this.level = this.maxLevel;
    }

    removeLevel() {
        this.level--;
        if (this.level < 0) this.level = 0;
    }

    getMultiplier() {
        const multipliers = {};
        for (const key in this.multiplier) {
            if (!Object.hasOwn(this.multiplier, key)) continue;
            
            const element = this.multiplier[key];
            
            multipliers[key] = element * (this.level)
        }
        return multipliers;
    }

    getPrice() {
        return 5;
    }
}