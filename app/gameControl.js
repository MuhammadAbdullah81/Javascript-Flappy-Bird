const canvas = document.getElementById("canvas")
canvas.height = 512
canvas.width = 288

export const ctx = canvas.getContext("2d")

const gameState = {
    isStopped: true
}