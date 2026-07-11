import { background, base, obstacle, player } from "./entities.js"

const canvas = document.getElementById("canvas")
canvas.height = 512
canvas.width = 288

const ctx = canvas.getContext("2d")


function animationLoop() {

    background.update(ctx)
    obstacle.update(ctx)
    base.update(ctx)
    player.update(ctx)

    requestAnimationFrame(animationLoop)
}


animationLoop()