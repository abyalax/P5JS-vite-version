import p5 from "p5";
import Animation from "./animation";
// import { collideRectRect } from "p5.collide2d";
import { Enemy } from "./enemy";

let dYHeart: number;

export default class Character extends Animation {

    yInit: number
    gravity: number
    jumpVelocity: number
    jumps: number
    isInvulnerable: boolean
    heart: p5.Image

    /**
     * @constructor
     * @param {p5.Image} image 
     * @param {Heart} heart 
     * @param {number} xPos 
     * @param {number} yPos 
     * @param {number} dy 
     * @param {number} spriteW 
     * @param {number} spriteH 
     * @param {number} proportion 
     */
    constructor(image: p5.Image, heart: p5.Image, xPos: number, yPos: number, dy: number, spriteW: number, spriteH: number, proportion: number) {
        super(image, xPos, yPos, dy, spriteW, spriteH, proportion);

        this.yInit = p5Instance.height - this.spriteH / proportion - dy;
        this.yPos = this.yInit;
        this.gravity = 4;
        this.jumpVelocity = 0;
        this.jumps = 0;
        this.isInvulnerable = false;
        this.heart = heart;
    }

    /**
     * @description Metode untuk melakukan jump pada Character
     * @returns {boolean}
     */
    public jump = () => {
        if (this.jumps < 2) {
            this.jumpVelocity = -40;
            this.jumps++;
            return true;
        }
        return false;
    }


    applyGravity() {
        this.yPos = this.yPos + this.jumpVelocity;
        this.jumpVelocity = this.jumpVelocity + this.gravity;
        if (this.yPos > this.yInit) {
            this.yPos = this.yInit;
            this.jumps = 0;
        }
    }

    setInvulnerable() {
        this.isInvulnerable = true;
        setTimeout(() => {
            this.isInvulnerable = false;
        }, 1000);
    }

    /**
     * 
     * @param {Enemy} enemy 
     * @param {*} charPrecision 
     * @param {*} enemyPrecision 
     * @returns 
     */
    isColliding(enemy: Enemy, charPrecision: number[], enemyPrecision: number[]) {

        if (this.isInvulnerable) {
            p5Instance.image(
                this.heart,
                this.xPos + (this.spriteW / this.proportion) / 2 - 10,
                this.yPos - this.dy - 10 - dYHeart,
                20, 20
            );
            dYHeart = dYHeart + 5;

            return false;
        }

        dYHeart = 0;

        p5Instance.noFill();
        p5Instance.stroke(255, 204, 0);

        // For Development
        // rect(
        // 	this.xPos + (100 - charPrecision[0] * 100),
        // 	(this.yPos - this.dy) - ((charPrecision[1]) * 100 - 100),
        // 	this.spriteW / this.proportion * charPrecision[0],
        // 	this.spriteH / this.proportion * charPrecision[1],
        // )

        // rect(
        // 	enemy.xPos + (100 - enemyPrecision[0] * 100),
        // 	(enemy.yPos - enemy.dy) - ((enemyPrecision[1]) * 100 - 100),
        // 	enemy.spriteW / enemy.proportion * enemyPrecision[0],
        // 	enemy.spriteH / enemy.proportion * enemyPrecision[1],
        // )

        const collision = window.collideRectRect(
            this.xPos + (100 - charPrecision[0] * 100),
            (this.yPos - this.dy) - ((charPrecision[1]) * 100 - 100),
            this.spriteW / this.proportion * charPrecision[0],
            this.spriteH / this.proportion * charPrecision[1],

            enemy.xPos + (100 - enemyPrecision[0] * 100),
            (enemy.yPos - enemy.dy) - ((enemyPrecision[1]) * 100 - 100),
            enemy.spriteW / enemy.proportion * enemyPrecision[0],
            enemy.spriteH / enemy.proportion * enemyPrecision[1],
        );

        return collision;
    }

}