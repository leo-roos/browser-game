export class InputManager {
    constructor(targetEl) {
        this.targetEl = targetEl;
        this.keys = {};
        this.keysLabeled = [
            {
                name: "move",
                label: "Move",
                keyLabel: "WASD",
                keys: [
                    "w", "a", "s", "d"
                ],
                active: false
            },
            {
                name: "shoot",
                label: "Shoot",
                keyLabel: "F",
                keys: [
                    " ", "f", "leftclick"
                ],
                active: false
            },
            {
                name: "rotate",
                label: "Rotate (aim)",
                keyLabel: "L & R Arrow",
                keys: [
                    "ArrowLeft", "ArrowRight"
                ],
                active: false
            },
        ];

        this.#init();
    }

    #keyDown(k) {
        this.keys[k] = true;
        const activated = this.keysLabeled.filter((key) => key.keys.includes(k));
        activated.forEach(key => {
            key.active = true;
            key.element.classList.add("active");
        });
    }

    #keyUp(k) {
        this.keys[k] = false;
        const deActivated = this.keysLabeled.filter((key) => key.keys.includes(k));
        deActivated.forEach(key => {
            let deActivate = true;
            key.keys.forEach(k2 => {
                if (this.keys[k2]) {
                    deActivate = false;
                }
            });
            if (deActivate) {
                key.active = false;
                key.element.classList.remove("active");
            }
        });
    }

    #init() {
        window.addEventListener("keydown", function (e) {
            this.#keyDown(e.key);
        }.bind(this));

        window.addEventListener("keyup", (e) => {
            this.#keyUp(e.key);
        });

        window.addEventListener("mousedown", function (e) {
            if (e.buttons == 1) {
                this.#keyDown("leftclick");
            }
        }.bind(this));

        window.addEventListener("mouseup", (e) => {
            if (e.buttons == 0) {
                this.#keyUp("leftclick");
            }
        });

        let el = document.createElement("div");
        el.setAttribute("id", "controls");
        this.keysLabeled.forEach(key => {
            let keyEl = document.createElement("div");
            keyEl.classList.add("control");
            keyEl.innerHTML = `
                <div class="key">${key.keyLabel}</div>
                <div class="label">${key.label}</div>
            `;
            key.element = keyEl;

            el.append(keyEl);
        });
        this.targetEl.append(el);
        return el;
    }
}