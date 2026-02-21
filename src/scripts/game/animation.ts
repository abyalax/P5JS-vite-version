import p5 from "p5";

export default class Animation {
    image: p5.Image;
    imgWidth: number;
    imgHeight: number;
    xPos: number;
    yPos: number;
    dy: number;
    spriteW: number;
    spriteH: number;
    proportion: number;
    matrix: Array<[number, number]>;
    currentFrame: number;

    constructor(image: p5.Image, xPos: number, yPos: number, dy: number, spriteW: number, spriteH: number, proportion: number) {
        this.image = image;
        this.imgWidth = image.width;
        this.imgHeight = image.height;
        this.xPos = xPos;
        this.yPos = yPos;
        this.dy = dy;
        this.spriteW = spriteW;
        this.spriteH = spriteH;
        this.proportion = proportion;
        this.matrix = this.makeMatrix();
        this.currentFrame = 0;
    }

    public show = () => {
        p5Instance.image(
            this.image,
            this.xPos,
            this.yPos - this.dy,
            this.spriteW / this.proportion,
            this.spriteH / this.proportion,
            this.matrix[this.currentFrame][0],
            this.matrix[this.currentFrame][1],
            this.spriteW,
            this.spriteH
        );
        this.animate();
    }

    public animate = () => {
		this.currentFrame++;
		if(this.currentFrame >= this.matrix.length - 1) {
			this.currentFrame = 0;
		}
	}

    private makeMatrix = () => {
        let columns = this.imgWidth / this.spriteW;
        let lines = this.imgHeight / this.spriteH;
        let matrix: Array<[number, number]> = [];

        for (let i = 0; i < lines; i++) {
            for (let j = 0; j < columns; j++) {
                matrix.push([j * this.spriteW, i * this.spriteH]);
            }
        }
        return matrix;
    }
}