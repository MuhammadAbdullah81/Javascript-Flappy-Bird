export function collisionDetection(player, obstacle, gameState) {

    const playerLeft = player.position.x
    const playerRight = player.position.x + player.aspectRatio.w
    const pipeLeft = obstacle.positionPipeTop.x
    const pipeRight = obstacle.positionPipeTop.x + obstacle.aspectRatio.w

    const overlapX = (playerRight >= pipeLeft && playerLeft <= pipeRight) ? true : false

    const playerTop = player.position.y
    const playerBottom = player.position.y + player.aspectRatio.h
    const pipeTop = obstacle.positionPipeTop.y + obstacle.aspectRatio.h
    const pipeBottom = obstacle.positionPipeBottom.y

    const overLapTop = playerTop <= pipeTop
    const overLapBottom = playerBottom >= pipeBottom

    if (overlapX && (overLapTop || overLapBottom)) {
        player.states.isAlive = false
        gameState.isPlaying = false
    }

}
