import { background, base, obstacle, player } from "./entities.js"
import { collisionDetection } from "./collisionDetection.js"
import "./movement.js"


const canvas = document.getElementById("canvas")
canvas.height = 512
canvas.width = 288

export const ctx = canvas.getContext("2d")

export const gameState = {
    isPlaying: true,
}

function animationLoop() {

    ctx.fillStyle = "#ffffff"

    background.update(ctx, gameState)
    obstacle.update(ctx, gameState)
    base.update(ctx, gameState)
    player.update(ctx, gameState)

    if (player.states.isFlyingUp) {
        player.fly()
    }

    collisionDetection(player, obstacle, gameState)
    requestAnimationFrame(animationLoop)
}

animationLoop()