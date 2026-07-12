import { background, base, obstacle, player } from "./entities.js"
import { collisionDetection } from "./collisionDetection.js"
import { handleTitle } from "./utilities.js"
import "./movement.js"


const canvas = document.getElementById("canvas")
export const title = document.getElementById("title")
canvas.height = 512
canvas.width = 288

export const ctx = canvas.getContext("2d")

export const gameState = {
    isPlaying: false,
    isNewStarted: true
}

function animationLoop() {
    background.update(ctx, gameState)
    obstacle.update(ctx, gameState)
    base.update(ctx, gameState)
    player.update(ctx, gameState)

    if (player.states.isFlyingUp) {
        player.fly()
    }

    collisionDetection(player, obstacle)

    if(player.states.isCollided) {
        handleTitle()
    }

    requestAnimationFrame(animationLoop)
}

animationLoop()