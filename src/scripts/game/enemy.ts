import p5 from "p5";
import Animation from "./animation";

export class Enemy extends Animation {
    velocity: number
    constructor(image: p5.Image, xPos: number, yPos: number, dy:number, spriteW:number, spriteH:number, proportion: number, velocity: number) {
		super(image, xPos, yPos, dy, spriteW, spriteH, proportion);
		this.velocity = velocity;
	}
	move() {
		this.xPos = this.xPos - this.velocity;
		if (this.xPos < - p5Instance.width / 4) {
			this.xPos = p5Instance.width;
		}
	}
	getxPos() {
		return this.xPos;
	}
	getSpriteW() {
		return this.spriteW;
	}
	getProportion() {
		return this.proportion;
	}
	resetxPos() {
		this.xPos = p5Instance.width;
	}
	setVelocity(velocity: number) {
		this.velocity = velocity;
	}
}