import { GameManager } from "./managers/GameManager.js";

let game;

function newGame(gameDiv) {
    if (game) game.isRunning = false;
    gameDiv.innerHTML = "";
    game = new GameManager(gameDiv);
    game.restart = () => {
        window.location.reload();
    }
}
document.addEventListener("DOMContentLoaded", function () {
    let gameDiv = document.getElementById("game");
    newGame(gameDiv);
});

window.addEventListener("resize", function() {
    game.updateBound(window.innerHeight, window.innerWidth)
})

document.addEventListener("mousemove", function(event) {
    game.updateMouse(event.clientX, event.clientY);
})