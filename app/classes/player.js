export class Player {
    constructor(
        {
            aspectRatio,
            position,
            assets
        }
    ) {
        this.aspectRatio = aspectRatio
        this.position = position
        this.image = new Image()
        this.assets = assets
        this.frameCounter = 0
        this.currentFrame = 0
        this.gravityVal = 2
        this.flyingSpeed = 3
        this.states = {
            isAlive: true,
            isFlyingUp: false
        }
        this.switchSprite("downFlap")
    }

    fly() {
        this.states.isFlyingUp = true

        if (this.position.y > 0) {
            this.position.y -= this.flyingSpeed
        }
    }


    gravity() {
        if (
            this.position.y < (400 - this.aspectRatio.h) &&
            !this.states.isFlyingUp
        ) {
            this.position.y += this.gravityVal
        }
    }

    animate() {
        this.frameCounter++

        if (this.frameCounter % 3 == 0) {

            this.currentFrame++

            if (this.currentFrame == 1) {
                this.switchSprite("upFlap")
            }
            else if (this.currentFrame == 2) {
                this.switchSprite("midFlap")
            }
            else if (this.currentFrame == 3) {
                this.switchSprite("downFlap")
                this.currentFrame = 0
            }

        }
    }

    switchSprite(sprite) {
        this.image.src = this.assets[sprite].imgSrc
    }

    draw(ctx) {
        ctx.drawImage(
            this.image,
            this.position.x, this.position.y,
            this.aspectRatio.w, this.aspectRatio.h
        )
    }

    update(ctx) {
        this.draw(ctx)

        if (this.states.isAlive) {
            this.animate()
            this.gravity()
        }
    }
}