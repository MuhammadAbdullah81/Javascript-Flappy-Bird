# 🐦 JavaScript Flappy Bird

A classic Flappy Bird clone built from scratch using vanilla JavaScript (ES6 Modules) and the HTML5 Canvas API. No frameworks, no build tools — just plain JS, sprite animation, gravity physics, and collision detection.

**🎮 Live Demo:** [https://muhammadabdullah81.github.io/Javascript-Flappy-Bird/](https://muhammadabdullah81.github.io/Javascript-Flappy-Bird/)

## 📝 Description

A lightweight Flappy Bird game recreated with pure JavaScript and HTML5 Canvas. Features sprite-based bird animation, scrolling parallax background, procedurally spawned pipes, gravity/flight physics, sound effects, and collision detection — all built with ES6 classes and modules, no frameworks or build tools required.

## ✨ Features

- 🎨 Smooth Canvas rendering with sprite-based bird flap animation
- 🌄 Infinite scrolling background and base
- 🚧 Randomly generated pipe obstacles with gap variation
- ⚡ Realistic gravity and flying physics
- 🔊 Sound effects for flying, falling, and collisions
- 💥 Precise collision detection
- ⌨️ Simple keyboard controls (no mouse/touch dependency)

## 🎮 Controls

| Key | Action |
|-----|--------|
| `Space` | Flap / fly up |
| `S` | Pause / Resume |
| `R` | Restart game |

## 🛠️ Tech Stack

- **HTML5** — Canvas for rendering
- **CSS3** — Basic styling
- **Vanilla JavaScript (ES6+)** — Classes, Modules, Canvas API

> ⚠️ **No frameworks or build tools are used.** This project runs directly in the browser using native ES6 modules. It is served locally using the **Live Server** VS Code extension (or any static file server) — no `npm install`, bundler, or compiler required.

## 📂 File Structure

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
│   ├── audio.js            # Sound class - handles playing audio tracks
│   ├── background.js       # Background class - scrolling bg/base logic
│   ├── pipe.js              # Pipe class - obstacle generation & movement
│   └── player.js           # Player class - bird physics, animation & sound
├── app.js                  # Entry point - game loop & canvas setup
├── assets.js                # Central registry of image/audio asset paths
├── entities.js              # Instantiates background, base, pipe & player
├── collisionDetection.js    # Collision logic between bird and pipes
├── movement.js               # Keyboard event listeners (controls)
├── utilities.js              # Title screen text & game reset logic
├── index.html                # Main HTML file with canvas element
├── style.css                 # Styling for canvas & title screen
└── README.md
```

## 🚀 Getting Started

Since this project uses ES6 modules, it must be run through a local server (opening `index.html` directly via `file://` will not work due to CORS restrictions on modules).

1. Clone the repository
   ```bash
   git clone https://github.com/muhammadabdullah81/Javascript-Flappy-Bird.git
   ```
2. Open the folder in VS Code
3. Install the **Live Server** extension (if not already installed)
4. Right-click `index.html` → **Open with Live Server**
5. Press `Space` to start flapping! 🐦

## 🧠 How It Works

- **`app.js`** runs the main `requestAnimationFrame` loop, updating and drawing the background, pipes, base, and player every frame.
- **`entities.js`** creates single instances of `Background`, `Pipe`, and `Player`, wiring them up with their respective assets and starting positions.
- **`Player`** extends the **`Sound`** class, so the bird can flap, fall under gravity, animate through sprite frames, and trigger sound effects for flying/falling/collision.
- **`Pipe`** randomly offsets its vertical gap each time it recycles off-screen, creating varied obstacles.
- **`collisionDetection.js`** checks for overlap between the bird's bounding box and the pipe's top/bottom bounding boxes.
- **`movement.js`** listens for keyboard input to control flying, pausing, and restarting the game.

## 📄 License

This project is open source and available for learning purposes.
