import p5 from "p5";

export default class Life {
    max: number;
    initial: number;
    current: number;
    width: number;
    height: number;
    heart: p5.Image;

	constructor(max: number, initial: number, heart: p5.Image) {
		this.max = max;
		this.initial = initial;
		this.current = initial;
		this.width = 50;
		this.height = 50;
		this.heart = heart;
	}

	show() {
		console.log(this.heart.constructor); 
		for (let i = 0; i < this.current; i++) {
			const margin = i * 10;
			p5Instance.image(this.heart, this.width * (i + 1) + margin, 10, this.width, this.height);
		}
	}

	gainLife() {
		this.current = this.current <= this.max ? this.current + 1 : this.current;
	}

	loseLife() {
		this.current = this.current > 0 ? this.current - 1 : this.current;
	}

	getCurrent() {
		return this.current;
	}

	resetLives() {
		this.current = this.max;
	}

}