export class Pipe {
    constructor(
        {
            positionPipeTop,
            positionPipeBottom,
            aspectRatio,
            assets,
            speed = 2
        }
    ) {
        this.aspectRatio = aspectRatio
        this.positionPipeTop = positionPipeTop
        this.positionPipeBottom = positionPipeBottom
        this.initialPositions = {
            initX: this.positionPipeTop.x,
            topY: this.positionPipeTop.y,
            bottomY: this.positionPipeBottom.y
        }
        this.speed = speed
        this.assets = assets

        for (const asset in this.assets) {
            this.assets[asset].image = new Image()
            this.assets[asset].image.src = this.assets[asset].imgSrc
        }

        this.getRandomHeight()
    }

    getRandomHeight() {

        this.positionPipeTop.y = this.initialPositions.topY
        this.positionPipeBottom.y = this.initialPositions.bottomY

        const offSet = Math.floor((Math.random() * 45) + 40)
        const turn = Math.floor(Math.random() * 2)

        if (turn == 1) {
            this.positionPipeTop.y += offSet
            this.positionPipeBottom.y += offSet
        }
        else {
            this.positionPipeTop.y -= offSet
            this.positionPipeBottom.y -= offSet
        }
    }


    slide() {
        this.positionPipeTop.x -= this.speed
        this.positionPipeBottom.x -= this.speed

        if (this.positionPipeTop.x < (-this.aspectRatio.w - 20) &&
            this.positionPipeBottom.x < (-this.aspectRatio.w - 20)) {
            this.positionPipeBottom.x = this.positionPipeTop.x = this.initialPositions.initX
            this.getRandomHeight()
        }
    }


    draw(ctx) {

        ctx.drawImage(
            this.assets.pipeTop.image,
            this.positionPipeTop.x, this.positionPipeTop.y,
            this.aspectRatio.w, this.aspectRatio.h
        )

        ctx.drawImage(
            this.assets.pipeBottom.image,
            this.positionPipeBottom.x, this.positionPipeBottom.y,
            this.aspectRatio.w, this.aspectRatio.h
        )

    }


    update(ctx, gameState) {
        this.draw(ctx)
        if (gameState.isPlaying) {
            this.slide()
        }
    }

    reset() {
        this.positionPipeBottom.x = this.positionPipeTop.x = this.initialPositions.initX
        this.positionPipeTop.y = this.initialPositions.topY
        this.positionPipeBottom.y = this.initialPositions.bottomY
    }
}