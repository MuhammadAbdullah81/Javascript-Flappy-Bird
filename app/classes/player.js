import { Sound } from "./audio.js"

export class Player extends Sound {
    constructor(
        {
            aspectRatio,
            position,
            assets,
            audioAssets,
            scale = { x: 1.5, y: 1.2 }
        }
    ) {

        super({ audioAssets: audioAssets })

        this.aspectRatio = aspectRatio
        this.position = position
        this.image = new Image()
        this.assets = assets
        this.scale = scale
        this.frameCounter = 0
        this.currentFrame = 0
        this.gravityVal = 3
        this.flyingSpeed = 2
        this.states = {
            isCollided: false,
            isFlyingUp: false
        }
        this.offSet = {
            x: 9,
            y: 3
        }
        this.handleState()
    }


    handleSounds() {

        if (this.states.isCollided) {
            super.playSound("collided")
            super.endSound = true
        }
        else if (this.states.isFlyingUp) {
            super.playSound("flyingUp")
        }
        else if (!this.states.isFlyingUp) {
            super.playSound("fallingDown")
        }
    }


    fly() {
        if (this.position.y > 0 && !this.states.isCollided) {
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
        else if (this.position.y >= (400 - this.aspectRatio.h)) {
            this.states.isCollided = true
        }
    }

    handleState() {
        if (this.states.isFlyingUp) {
            this.animate()
        }
        else {
            this.switchSprite("upFlap")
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

        const playerX = this.position.x - this.offSet.x
        const playerY = this.position.y - this.offSet.y
        const playerW = this.aspectRatio.w * this.scale.x
        const playerH = this.aspectRatio.h * this.scale.y
        
        ctx.drawImage(
            this.image,
            playerX, playerY,
            playerW, playerH
        )
    }

    update(ctx, gameState) {

        this.draw(ctx)
        // this.handleState()

        this.animate()

        if (!this.states.isCollided && gameState.isPlaying) {
            this.gravity()
        }

        if (gameState.isPlaying) {
            this.handleSounds()
        }

        if (this.states.isCollided) {
            gameState.isPlaying = false
        }

    }

    reset() {
        this.position = { x: 20, y: 20 }
        this.states.isCollided = false
        this.states.isFlyingUp = false
        super.endSound = false
    }
}