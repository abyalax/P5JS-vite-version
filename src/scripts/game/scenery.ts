import p5 from "p5";

export default class Scenery {
    private image: p5.Image
    private velocity: number
    private x1: number = 0;
    private x2: number = p5Instance.width;

    constructor(image: p5.Image, velocity: number) {
        this.image = image;
        this.velocity = velocity;
    }

    public show() {
        p5Instance.image(this.image, this.x1, 0, p5Instance.width, p5Instance.height);
        p5Instance.image(this.image, this.x2, 0, p5Instance.width, p5Instance.height);
    }

    public move() {
        this.x1 = this.x1 - this.velocity;
        this.x2 = this.x2 - this.velocity;

        if (this.x1 < -p5Instance.width) {
            this.x1 = p5Instance.width;
        }
        if (this.x2 < -p5Instance.width) {
            this.x2 = p5Instance.width;
        }
    }

 }