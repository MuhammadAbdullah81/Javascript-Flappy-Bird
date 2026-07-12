# 🐦 JavaScript Flappy Bird

A browser-based recreation of the classic **Flappy Bird** game, built entirely with vanilla JavaScript and the HTML5 Canvas API. The project uses an object-oriented, class-based architecture with separate modules for the background, pipes, player, sound, collision detection, and input handling — no external libraries, frameworks, or build tools involved. Just pure JavaScript, HTML, and CSS running through a Live Server for instant, hassle-free development.

🔗 **Live Demo:** [https://muhammadabdullah81.github.io/Javascript-Flappy-Bird/](https://muhammadabdullah81.github.io/Javascript-Flappy-Bird/)

---

## 🎮 How to Play

| Key | Action |
|-----|--------|
| `S` | Start / Pause the game |
| `R` | Restart the game |
| `Space` (hold) | Make the bird fly up |

Avoid the pipes and keep the bird in the air for as long as possible!

---

## 🛠️ Tech Stack

- **HTML5** — Canvas rendering
- **CSS3** — Styling and layout
- **Vanilla JavaScript (ES6 Modules)** — Game logic, classes, and animation loop
- **No frameworks, no libraries, no build tools** — the project runs directly using the **Live Server** extension (VS Code) or any static file server

---

## 📁 File Structure

```
Javascript-Flappy-Bird/
├── assets/
│   ├── audio/
│   │   ├── collided.wav
│   │   ├── flyingUp.wav
│   │   └── fallingDown.wav
│   └── objects/
│       ├── background-day.png
│       ├── base.png
│       ├── downflap.png
│       ├── midflap.png
│       ├── upflap.png
│       ├── pipetop.png
│       └── pipebottom.png
├── classes/
│   ├── audio.js            # Sound class - handles playing game audio
│   ├── background.js       # Background class - scrolling background & base
│   ├── pipe.js              # Pipe class - obstacle generation & movement
│   └── player.js           # Player class - bird physics, animation & sounds
├── app.js                  # Entry point - canvas setup & main animation loop
├── assets.js                # Central registry of image & audio asset paths
├── entities.js              # Instantiates game entities (background, base, obstacle, player)
├── collisionDetection.js    # Collision detection between player & pipes
├── movement.js               # Keyboard input handling (start, pause, restart, fly)
├── utilities.js              # Helper functions (title screen text, game reset)
├── index.html                # Main HTML file with the canvas element
└── style.css                 # Styling for the game canvas and title screen
```

---

## 🚀 Getting Started

Since this project uses **no build tools or bundlers**, setup is quick and simple:

1. **Clone the repository**
   ```bash
   git clone https://github.com/muhammadabdullah81/Javascript-Flappy-Bird.git
   ```
2. **Open the folder** in your code editor (e.g. VS Code).
3. **Run it with Live Server**
   - Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code.
   - Right-click `index.html` and select **"Open with Live Server"**.
4. The game will open in your browser — hit `S` to start playing!

> ⚠️ Note: Since the project uses ES6 modules (`import`/`export`), opening `index.html` directly via the `file://` protocol won't work. It must be served through Live Server or any local/static HTTP server.

---

## 🧩 Project Architecture

The game follows a simple, modular class-based design:

- **`Sound`** — Base class that preloads and plays audio tracks.
- **`Background`** — Handles infinite horizontal scrolling for the sky and ground.
- **`Pipe`** — Manages pipe pair positioning, randomized gaps, and looping movement.
- **`Player`** *(extends `Sound`)* — Controls bird physics (gravity & flap), sprite animation, and collision-triggered sound effects.
- **`collisionDetection()`** — Checks for overlap between the player and pipes on every frame.
- **`app.js`** — Ties everything together in a `requestAnimationFrame` game loop.

---

## 📄 License

This project is open-source and available for learning and personal use.
