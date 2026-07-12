import { player, obstacle, background, base } from "./entities.js"
import { title, gameState } from "./app.js"

export function handleTitle() {

    const heading = title.querySelector("h1")
    const subTitle = title.querySelector("p")

    if (player.states.isCollided) {
        title.classList.remove("hidden")
        heading.textContent = "Game Over"
        subTitle.textContent = "Hit R to restart"
    }
    else {
        heading.textContent = "Paused"
        subTitle.textContent = "Hit s to resume"
    }

}

export function reset() {
    title.classList.add("hidden")
    obstacle.reset()
    background.reset()
    base.reset()
    player.reset()
}