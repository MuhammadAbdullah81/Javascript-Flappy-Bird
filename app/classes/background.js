export class Background {
    constructor(
        {
            position,
            aspectRatio,
            assets,
            speed = 2
        }
    ) {
        this.aspectRatio = aspectRatio
        this.positionPrimary = position
        this.positionSecondary = {
            x: this.aspectRatio.w,
            y: this.positionPrimary.y
        }
        this.speed = speed
        this.image = new Image()
        this.image.src = assets.imgSrc
    }

    slide() {
        this.positionPrimary.x -= this.speed
        this.positionSecondary.x -= this.speed

        if (this.positionPrimary.x < -this.aspectRatio.w) {
            this.positionPrimary.x += (this.aspectRatio.w * 2)
        }
        else if (this.positionSecondary.x < -this.aspectRatio.w) {
            this.positionSecondary.x += (this.aspectRatio.w * 2)
        }
    }

    draw(ctx) {
        ctx.drawImage(
            this.image,
            this.positionPrimary.x, this.positionPrimary.y,
            this.aspectRatio.w, this.aspectRatio.h
        )

        ctx.drawImage(
            this.image,
            this.positionSecondary.x, this.positionSecondary.y,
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
        this.positionPrimary.x = 0
        this.positionSecondary = {
            x: this.aspectRatio.w,
            y: this.positionPrimary.y
        }
    }
}