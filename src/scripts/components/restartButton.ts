import p5 from "p5";

export default class RestartButton {
    private text: string
    private x: number
    private y: number
    private button: p5.Element | undefined

    constructor(text: string, x: number, y: number) {
        this.text = text;
        this.x = x;
        this.y = y;
        this.button = p5Instance.createButton(this.text);
        this.button.position(this.x, this.y);
        this.button.center('horizontal');
        this.button.addClass('action-button');
        this.button.mousePressed(() => this.restartGame())
    }

    public restartGame() {
        this.button?.remove();
        this.button = undefined;
        console.log('Restart game');
    }

    public draw() {
        this.button = p5Instance.createButton(this.text);
        this.button.position(this.x - 120, this.y);
        this.button.addClass('action-button');
        this.button.mousePressed(() => this.restartGame())
    }

}