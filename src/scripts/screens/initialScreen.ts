import p5 from "p5";
import StartButton from "../components/startButton";
import Scenery from "../game/scenery";
import BaseScreen from "./BaseScreen";

export default class InitialScreen extends BaseScreen {
    private background: Scenery[] = []
    private bgImages: p5.Image[] = []
    private _startButton: StartButton | undefined;
    private customFont: p5.Font | undefined

    public preload(pathsToImages: string[]) {
        pathsToImages.forEach(s => this.bgImages.push(p5Instance.loadImage(s)))
        this.customFont = p5Instance.loadFont('/assets/other/customFont.otf')
    }

    public setup(velocities: number[] = [0]) {
        velocities.forEach((v, index) => this.background.push(new Scenery(this.bgImages[index], v)))
        this.startButton = new StartButton('Start Game', p5Instance.width / 2 - 100, p5Instance.height / 1.6);
    }

    private text() {
        p5Instance.fill(255)
        p5Instance.strokeWeight(2)
        p5Instance.stroke(245, 1)
        p5Instance.textAlign(p5Instance.CENTER)
        p5Instance.textFont(this.customFont as p5.Font)
        p5Instance.textSize(150)
        p5Instance.text('Actulio\'s', p5Instance.width / 2, p5Instance.height / 2 - 100)
        p5Instance.textSize(50)
        p5Instance.text('Adventures', p5Instance.width / 2, p5Instance.height / 2 + 10)
    }

    public draw() {
        this.background.forEach(e => {
            e.show();
            e.move();
        })
        this.text();
    }

    public get startButton(): StartButton | undefined {
        return this._startButton;
    }

    public set startButton(value: StartButton | undefined) {
        this._startButton = value;
    }
}