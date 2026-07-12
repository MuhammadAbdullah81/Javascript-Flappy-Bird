import { player } from "./entities.js"
import { gameState } from "./app.js"

window.addEventListener("keydown",(e)=>{
    const code = e.keyCode
    if(code == 32 && gameState.isPlaying) {
        player.states.isFlyingUp = true
    }
})

window.addEventListener("keyup",(e)=>{
    const code = e.keyCode
    if(code == 32) {
        player.states.isFlyingUp = false
    }
})

window.addEventListener("click",(e)=> {
    gameState.isPlaying = !gameState.isPlaying
})