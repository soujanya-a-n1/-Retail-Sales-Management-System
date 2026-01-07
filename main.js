/**
 * Pixel Dino Runner
 * Plain HTML5 Canvas + Vanilla JS (ES Module)
 * Handles game loop, physics, rendering, inputs, sounds, and persistence.
 */

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const jumpBtn = document.getElementById('jumpBtn');
const muteBtn = document.getElementById('muteBtn');
const menuOverlay = document.getElementById('menuOverlay');
const gameOverOverlay = document.getElementById('gameOverOverlay');
const scoreValue = document.getElementById('scoreValue');
const highScoreValue = document.getElementById('highScoreValue');

const GAME_WIDTH = 800;
const GAME_HEIGHT = 240;
const LOCALSTORAGE_KEY = 'dinoRunnerHighScore';

const GameStates = Object.freeze({
    MENU: 'MENU',
    RUNNING: 'RUNNING',
    GAME_OVER: 'GAME_OVER',
    PAUSED: 'PAUSED'
});

const Palettes = {
    day: {
        sky: '#cbeefd',
        ground: '#7c7c7c',
        cactus: '#4c7a4f',
        dino: '#2e2e2e',
        clouds: '#ffffff',
        sun: '#f7d079'
    },
    night: {
        sky: '#001522',
        ground: '#4d4d4d',
        cactus: '#8ff7a1',
        dino: '#f8f8f8',
        clouds: '#b0cdde',
        sun: '#8fb1ff'
    }
};

const CONSTANTS = {
    gravity: 2000,
    jumpForce: 720,
    groundY: GAME_HEIGHT - 40,
    startingSpeed: 300,
    maxSpeed: 600,
    scoreRate: 60,
    spawnInterval: 1.5,
    minSpawnInterval: 0.7,
    dayNightThreshold: 1000
};

let dino;
let obstacles = [];
let particles = [];
let clouds = [];
let currentState = GameStates.MENU;
let isMuted = false;
let lastTime = 0;
let speed = CONSTANTS.startingSpeed;
let score = 0;
let highScore = parseInt(localStorage.getItem(LOCALSTORAGE_KEY) || '0', 10);
let spawnTimer = 0;
let paletteMode = 'day';
let paletteSwitchScore = CONSTANTS.dayNightThreshold;

const sprite = new Image();
sprite.src = 'assets/sprites.png';

class SoundManager {
    constructor() {
        this.sounds = {
            jump: new Audio('assets/jump.wav'),
            crash: new Audio('assets/crash.wav')
        };
        Object.values(this.sounds).forEach(audio => {
            audio.preload = 'auto';
            audio.volume = 0.6;
        });
    }

    play(name) {
        if (isMuted) return;
        const audio = this.sounds[name];
        if (!audio) return;

        try {
            audio.currentTime = 0;
            audio.play();
        } catch (err) {
            console.warn('Audio blocked:', err);
        }
    }
}

const soundManager = new SoundManager();

class Dino {
    constructor() {
        this.reset();
        this.frames = [
            { x: 0, y: 0, w: 24, h: 24 },
            { x: 24, y: 0, w: 24, h: 24 },
            { x: 48, y: 0, w: 24, h: 24 },
            { x: 72, y: 0, w: 24, h: 24 }
        ];
        this.frameIndex = 0;
        this.frameTimer = 0;
        this.frameInterval = 0.08;
    }

    reset() {
        this.width = 48;
        this.height = 50;
        this.x = 60;
        this.y = CONSTANTS.groundY - this.height;
        this.vy = 0;
        this.isJumping = false;
    }

    jump() {
        if (this.isJumping) return;
        this.vy = -CONSTANTS.jumpForce;
        this.isJumping = true;
        soundManager.play('jump');
    }

    update(dt) {
        this.vy += CONSTANTS.gravity * dt;
        this.y += this.vy * dt;
        if (this.y >= CONSTANTS.groundY - this.height) {
            this.y = CONSTANTS.groundY - this.height;
            this.vy = 0;
            this.isJumping = false;
        }

        this.frameTimer += dt;
        if (this.frameTimer > this.frameInterval) {
            this.frameIndex = (this.frameIndex + 1) % 3;
            this.frameTimer = 0;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.imageSmoothingEnabled = false;
        const frame = this.isJumping ? this.frames[3] : this.frames[this.frameIndex];
        ctx.drawImage(sprite, frame.x, frame.y, frame.w, frame.h, 0, 0, this.width, this.height);
        ctx.restore();
    }

    getBounds() {
        return {
            x: this.x + 8,
            y: this.y + 6,
            w: this.width - 16,
            h: this.height - 12
        };
    }
}

class Obstacle {
    constructor(type) {
        this.type = type;
        this.speed = speed;

        if (type === 'cactus') {
            const size = Math.ceil(Math.random() * 3);
            this.width = 20 * size;
            this.height = 30 + size * 10;
            this.y = CONSTANTS.groundY - this.height;
            this.spriteX = 0;
            this.spriteY = 24;
        } else {
            this.width = 46;
            this.height = 32;
            this.y = CONSTANTS.groundY - this.height - (Math.random() * 40 + 20);
            this.spriteX = 64;
            this.spriteY = 24;
            this.frame = 0;
            this.frameTimer = 0;
        }
        this.x = GAME_WIDTH + Math.random() * 100;
    }

    update(dt) {
        this.x -= speed * dt;
        if (this.type === 'ptero') {
            this.frameTimer += dt;
            if (this.frameTimer > 0.2) {
                this.frame = (this.frame + 1) % 2;
                this.frameTimer = 0;
            }
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        if (this.type === 'cactus') {
            ctx.drawImage(sprite, this.spriteX, this.spriteY, 20, 32, 0, this.height - 32, this.width, 32);
        } else {
            ctx.drawImage(sprite, this.spriteX + this.frame * 46, this.spriteY + 32, 46, 32, 0, 0, this.width, this.height);
        }
        ctx.restore();
    }

    isOffscreen() {
        return this.x + this.width < -10;
    }

    collidesWith(dinoBounds) {
        const bounds = {
            x: this.x + 6,
            y: this.y + 6,
            w: this.width - 12,
            h: this.height - 12
        };
        return !(
            dinoBounds.x > bounds.x + bounds.w ||
            dinoBounds.x + dinoBounds.w < bounds.x ||
            dinoBounds.y > bounds.y + bounds.h ||
            dinoBounds.y + dinoBounds.h < bounds.y
        );
    }
}

class Cloud {
    constructor() {
        this.x = GAME_WIDTH + Math.random() * 200;
        this.y = 30 + Math.random() * 80;
        this.speed = 20 + Math.random() * 20;
        this.width = 60 + Math.random() * 40;
    }

    update(dt) {
        this.x -= this.speed * dt;
    }

    draw() {
        ctx.fillStyle = Palettes[paletteMode].clouds;
        ctx.globalAlpha = 0.8;
        ctx.fillRect(this.x, this.y, this.width, 16);
        ctx.globalAlpha = 1;
    }

    isOffscreen() {
        return this.x + this.width < 0;
    }
}

function init() {
    resizeCanvas();
    dino = new Dino();
    clouds = Array.from({ length: 3 }, () => new Cloud());
    updateScoreUI();
    highScoreValue.textContent = formatScore(highScore);
    requestAnimationFrame(loop);
}

function startGame() {
    obstacles = [];
    particles = [];
    clouds = Array.from({ length: 3 }, () => new Cloud());
    dino.reset();
    score = 0;
    speed = CONSTANTS.startingSpeed;
    spawnTimer = 0;
    paletteMode = 'day';
    paletteSwitchScore = CONSTANTS.dayNightThreshold;
    currentState = GameStates.RUNNING;
    hideOverlay(menuOverlay);
    hideOverlay(gameOverOverlay);
}

function gameOver() {
    currentState = GameStates.GAME_OVER;
    showOverlay(gameOverOverlay);
    soundManager.play('crash');
    if (score > highScore) {
        highScore = Math.floor(score);
        localStorage.setItem(LOCALSTORAGE_KEY, String(highScore));
        highScoreValue.textContent = formatScore(highScore);
    }
}

function pauseGame() {
    if (currentState !== GameStates.RUNNING) return;
    currentState = GameStates.PAUSED;
    showOverlay(menuOverlay);
    menuOverlay.querySelector('.overlay-title').textContent = 'Paused';
    menuOverlay.querySelector('.overlay-text').textContent = 'Press Start / Enter to resume.';
}

function resumeGame() {
    if (currentState !== GameStates.PAUSED) return;
    currentState = GameStates.RUNNING;
    hideOverlay(menuOverlay);
    menuOverlay.querySelector('.overlay-title').textContent = 'Chrome Dino Tribute';
    menuOverlay.querySelector('.overlay-text').textContent = 'Tap Start or press Enter to run.';
}

function loop(timestamp) {
    const delta = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    if (currentState === GameStates.RUNNING) {
        update(delta);
    }

    render();
    requestAnimationFrame(loop);
}

function update(dt) {
    dino.update(dt);
    speed = Math.min(CONSTANTS.startingSpeed + score * 0.2, CONSTANTS.maxSpeed);
    spawnTimer += dt;

    const interval = Math.max(CONSTANTS.spawnInterval - score / 1000, CONSTANTS.minSpawnInterval);
    if (spawnTimer > interval) {
        const type = Math.random() > 0.8 && score > 400 ? 'ptero' : 'cactus';
        obstacles.push(new Obstacle(type));
        spawnTimer = 0;
    }

    obstacles.forEach(obs => obs.update(dt));
    obstacles = obstacles.filter(obs => !obs.isOffscreen());

    clouds.forEach(cloud => cloud.update(dt));
    if (clouds.length < 3) {
        clouds.push(new Cloud());
    }
    clouds = clouds.filter(cloud => !cloud.isOffscreen());

    score += CONSTANTS.scoreRate * dt;
    updateScoreUI();
    handleDayNight();

    const dinoBounds = dino.getBounds();
    if (obstacles.some(obs => obs.collidesWith(dinoBounds))) {
        gameOver();
    }
}

function render() {
    ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    ctx.fillStyle = Palettes[paletteMode].sky;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    ctx.fillStyle = Palettes[paletteMode].clouds;
    clouds.forEach(cloud => cloud.draw());

    ctx.fillStyle = Palettes[paletteMode].ground;
    ctx.fillRect(0, CONSTANTS.groundY, GAME_WIDTH, 4);

    obstacles.forEach(obs => obs.draw());
    dino.draw();

    if (currentState === GameStates.GAME_OVER) {
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    }
}

function handleDayNight() {
    if (score >= paletteSwitchScore) {
        paletteMode = paletteMode === 'day' ? 'night' : 'day';
        paletteSwitchScore += CONSTANTS.dayNightThreshold;
    }
}

function updateScoreUI() {
    scoreValue.textContent = formatScore(Math.floor(score));
}

function formatScore(value) {
    return value.toString().padStart(5, '0');
}

function showOverlay(node) {
    node.classList.add('overlay--visible');
}

function hideOverlay(node) {
    node.classList.remove('overlay--visible');
}

function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = GAME_WIDTH * dpr;
    canvas.height = GAME_HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function bindUI() {
    startBtn.addEventListener('click', () => {
        if (currentState === GameStates.PAUSED) {
            resumeGame();
        } else {
            startGame();
        }
    });

    restartBtn.addEventListener('click', () => {
        if (currentState === GameStates.GAME_OVER) {
            startGame();
        }
    });

    muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        muteBtn.setAttribute('aria-pressed', String(isMuted));
        muteBtn.textContent = isMuted ? '🔇' : '🔈';
    });

    const jumpHandler = evt => {
        evt.preventDefault();
        if (currentState === GameStates.MENU) {
            startGame();
        }
        if (currentState === GameStates.RUNNING) {
            dino.jump();
        } else if (currentState === GameStates.GAME_OVER) {
            startGame();
        }
    };

    jumpBtn.addEventListener('pointerdown', jumpHandler);
    jumpBtn.addEventListener('touchstart', jumpHandler, { passive: false });

    window.addEventListener('keydown', event => {
        if (['Space', 'ArrowUp'].includes(event.code)) {
            event.preventDefault();
            if (currentState === GameStates.RUNNING) {
                dino.jump();
            } else if (currentState === GameStates.MENU) {
                startGame();
            } else if (currentState === GameStates.GAME_OVER) {
                startGame();
            }
        }

        if (['Enter', 'KeyR'].includes(event.code)) {
            if (currentState === GameStates.GAME_OVER || currentState === GameStates.MENU) {
                startGame();
            } else if (currentState === GameStates.PAUSED) {
                resumeGame();
            }
        }

        if (event.code === 'Escape') {
            if (currentState === GameStates.RUNNING) {
                pauseGame();
            } else if (currentState === GameStates.PAUSED) {
                resumeGame();
            }
        }
    });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            pauseGame();
        }
    });

    window.addEventListener('resize', resizeCanvas);
}

bindUI();
init();