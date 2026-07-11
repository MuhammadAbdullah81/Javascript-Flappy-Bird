export function collisionDetection(player, obstacle, gameState) {
    if (
        ((player.position.x + player.aspectRatio.w) >= obstacle.positionPipeTop.x ||
            (player.position.x + player.aspectRatio.w) >= obstacle.positionPipeBottom.x) &&
        ((player.position.x + player.aspectRatio.w) <= (obstacle.positionPipeTop.x + obstacle.aspectRatio.w) ||
            (player.position.x + player.aspectRatio.w) <= (obstacle.positionPipeBottom.x + obstacle.aspectRatio.w)) &&
        (player.position.y <= (obstacle.positionPipeTop.y + obstacle.aspectRatio.h) ||
            (player.position.y + player.aspectRatio.h) >= obstacle.positionPipeBottom.y)
    ) {
        player.states.isAlive = false
        gameState.isPlaying = false
    }

}