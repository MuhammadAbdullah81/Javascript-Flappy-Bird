import { background, base, obstacle, player } from "./entities.js"
import { collisionDetection } from "./collisionDetection.js"
import { ctx } from "./gameControl.js"
import "./movement.js"


function animationLoop() {

    background.update(ctx)
    obstacle.update(ctx)
    base.update(ctx)
    player.update(ctx)

    if(player.states.isFlyingUp) {
        player.fly()
    }

    collisionDetection(player,obstacle)
    requestAnimationFrame(animationLoop)
}

animationLoop()