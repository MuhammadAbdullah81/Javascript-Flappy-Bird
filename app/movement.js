import { background, base, obstacle, player } from "./entities.js"
import { handleTitle, reset } from "./utilities.js"
import { gameState, title } from "./app.js"

window.addEventListener("keydown", (e) => {

    const code = e.keyCode

    if (code == 83) {
        gameState.isPlaying = !gameState.isPlaying
        title.classList.toggle("hidden")
        handleTitle()
    }

    if (code == 82) {
        gameState.isPlaying = true
        handleTitle()
        reset()
    }

    if (code == 32 && gameState.isPlaying) {
        player.states.isFlyingUp = true
    }
})

window.addEventListener("keyup", (e) => {
    const code = e.keyCode
    if (code == 32) {
        player.states.isFlyingUp = false
    }
})