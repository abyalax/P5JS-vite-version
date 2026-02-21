import p5 from "p5";
import Score from "../game/score";
import { Enemy } from "../game/enemy";
import Life from "../game/life";
import RestartButton from "../components/restartButton";
import Scenery from "../game/scenery";
import { g_character, g_isGameOver } from "../../states/globalState";
import Character from "../game/character";

type Images = {
    [key: string]: p5.Image[];
}

export default class GameScreen {

    images: Images;
    background: Scenery[];
    score: Score;
    enemies: Enemy[];
    life: Life;
    enemyIndex: number;
    restartButton: RestartButton;

    constructor() {
        this.images = {
            background: [],
            character: [],
            enemies: [],
            gameover: [],
            heart: [],
            dead: [],
        } as Images;
        this.background = [];
        this.score = new Score();
        this.enemies = [];
        this.life = new Life(3, 3, this.images.heart[0]);
        this.enemyIndex = 0;
        this.restartButton = new RestartButton("Restart", p5Instance.width / 2, p5Instance.height / 2);
    }

    preload({ pathsToImages }: { pathsToImages: { name: string; paths: string[] }[] }) {
        pathsToImages.forEach(obj => {
            obj.paths.forEach(s =>
                this.images[obj.name].push(p5Instance.loadImage(s))
            );
        })
    }

    setup(velocities = [0]) {
        velocities.forEach((value, index) => this.background.push(
            new Scenery(this.images.background[index], value)
        )
        );

        const character = new Character(
            this.images.character[0],
            this.images.heart[0],
            0,
            p5Instance.height - 135,
            10, 277, 347, 2
        );

        Object.assign(g_isGameOver, false)
        Object.assign(g_character, character)

        this.enemies.push(new Enemy(this.images.enemies[0], p5Instance.width - 225, p5Instance.height - 225, -10, 450, 450, 2, 10));
        this.enemies.push(new Enemy(this.images.enemies[1], p5Instance.width - 225, p5Instance.height - 225, -10, 450, 450, 2, 10));
        this.enemies.push(new Enemy(this.images.enemies[2], p5Instance.width - 225, p5Instance.height - 225, -10, 450, 450, 2, 10));

        this.score = new Score();
        this.life = new Life(3, 3, this.images.heart[0]);
        this.restartButton = new RestartButton('Restart Game', p5Instance.windowWidth / 2, p5Instance.windowHeight / 1.6);
    }

    handleCollision() {
        this.life.loseLife();
        g_character?.setInvulnerable();
        if (this.life.getCurrent() === 0) {
            Object.assign(g_isGameOver, true);
        }
    }

    /**
     * @description Fungsi untuk menghandle jika game over
     * @see image() - Menggunakan fungsi bawaan p5js untuk menampilkan gambar gameover
     * @see this.restartButton.draw() - Menampilkan tombol restart
     * @see noLoop() - Fungsi bawaan p5js untuk menghentikan perulangan
     */
    handleGameOver() {
        p5Instance.image(
            this.images.gameover[0],
            p5Instance.windowWidth / 2 - this.images.gameover[0].width / 2,
            p5Instance.windowHeight / 2 - this.images.gameover[0].height / 2
        );
        this.restartButton.draw();

        p5Instance.image(
            this.images.dead[0],
            20,
            p5Instance.windowHeight - 130 - 20,
            130,
            130
        );

        p5Instance.noLoop();

        this.score.resetScore();
        this.life.resetLives();
        this.handleEnemies();
    }

    /**
     * @description Fungsi untuk mengelola musuh
     */
    handleEnemies() {
        const enemy = this.enemies[this.enemyIndex];
        const xPos = enemy.getxPos();
        let xLimit;

        xLimit = g_isGameOver ? xPos + 1 : -enemy.getSpriteW() / enemy.getProportion();

        if (xPos < xLimit) {
            const randomIdx = Math.floor(Math.random() * this.images.enemies.length);
            const randomVelocity = 10 + Math.floor(Math.random() * 30);
            enemy.resetxPos();
            this.enemyIndex = randomIdx;
            this.enemies[randomIdx].setVelocity(randomVelocity);
        }

        if (!g_isGameOver) {
            this.enemies[this.enemyIndex].show();
            this.enemies[this.enemyIndex].move();
        }

    }

    /**
     * @description Fungsi untuk membuat canvas di p5js
     */
    draw() {
        this.background.forEach((element) => {
            element.show();
            if (!g_isGameOver) {
                element.move();
            }
        });
        this.score.show();
        this.life.show();

        if (!g_isGameOver) {
            this.score.addScore();

            g_character?.show();
            g_character?.applyGravity();

            this.handleEnemies();

            if (g_character?.isColliding(this.enemies[this.enemyIndex], [0.8, 1], [0.5, 0.7])) {
                this.handleCollision();
            }
        } else {
            this.handleGameOver();
        }
    }
}