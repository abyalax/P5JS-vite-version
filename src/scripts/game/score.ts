export default class Score {
    score: number;
	constructor() {
		this.score = 0;
	}

	show() {
		p5Instance.textAlign(p5Instance.RIGHT);
		p5Instance.fill('#fff');
		p5Instance.textSize(50);
		p5Instance.text(this.score, p5Instance.width - 30, 50);
	}

	addScore() {
		this.score = this.score + 0.05;
	}

	resetScore(){
		this.score = 0;
	}

}
