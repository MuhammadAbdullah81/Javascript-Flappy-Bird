import { Background } from "./classes/background.js"
import { Pipe } from "./classes/pipe.js"
import { Player } from "./classes/player.js"
import { assets, audioAssets } from "./assets.js"


export const background = new Background(
    {
        position: {
            x: 0,
            y: 0
        },
        aspectRatio: {
            h: 512,
            w: 288
        },
        assets: {
            ...assets.background.bg
        },
        speed: 1
    }
)

export const base = new Background(
    {
        position: {
            x: 0,
            y: 400
        },
        aspectRatio: {
            h: 112,
            w: 336
        },
        assets: {
            ...assets.background.base
        }
    }
)

export const obstacle = new Pipe(
    {
        aspectRatio: {
            h: 320,
            w: 52
        },
        positionPipeTop: {
            x: 612,
            y: -110 
        },
        positionPipeBottom: {
            x: 612,
            y: 302 
        },
        assets: {
            ...assets.pipe
        }
    }
)

export const player = new Player(
    {
        position: {
            x: 10,
            y: 20
        },
        aspectRatio: {
            h: 24,
            w: 34
        },
        assets: {
            ...assets.bird
        },
        audioAssets: {
            ...audioAssets.playerRelated
        }
    }
)