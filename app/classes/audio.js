import { gameState } from "../app.js"

export class Sound {
    constructor(
        {
            audioAssets
        }
    ) {
        this.endSound = false
        this.audioAssets = audioAssets
        for (const audio in this.audioAssets) {
            this.audioAssets[audio].track = new Audio(this.audioAssets[audio].src)
        }
    }

    playSound(name) {
        if (this.endSound) return
        const sound = this.audioAssets[name].track
        sound.play()
    }

}