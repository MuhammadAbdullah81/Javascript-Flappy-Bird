export function collisionDetection(player, obstacle) {
    if (
        ((player.position.x + player.aspectRatio.w) >= obstacle.positionPipeTop.x &&
            (player.position.x + player.aspectRatio.w) >= obstacle.positionPipeBottom.x) &&
        (player.position.y <= (obstacle.positionPipeTop.y + obstacle.aspectRatio.h) ||
            (player.position.y + player.aspectRatio.h) >= obstacle.positionPipeBottom.y)
    ) {
        player.states.isAlive = false
    }

}