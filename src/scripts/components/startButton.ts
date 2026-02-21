import p5 from "p5";
import { g_currentScreen } from "../../states/globalState";

export default class StartButton {
    private text: string;
    private x: number;
    private y: number;
    private button: p5.Element | null;
    constructor(text: string, x: number, y: number) {
        this.text = text;
        this.x = x;
        this.y = y;

        this.button = p5Instance.createButton(this.text);
        this.button.position(this.x, this.y);
        this.button.addClass('action-button');
        this.button.mousePressed(() => this.changeScreen());
    }

    draw() {
        this.button?.position(this.x, this.y);
        this.button?.center('horizontal');
        this.button?.addClass('action-button');
        this.button?.mousePressed(() => this.changeScreen())
    }

    changeScreen() {
        this.button?.remove();
        this.button = null;
        Object.assign(g_currentScreen, 'gameScreen');
    }

}