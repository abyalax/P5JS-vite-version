import { SoundFile } from "p5";
import { createP5Instance, p5WithSound } from "./scripts/p5Instance";
import InitialScreen from "./scripts/screens/initialScreen";
import { g_currentScreen } from "./states/globalState";
import BaseScreen from "./scripts/screens/BaseScreen";
import GameScreen from "./scripts/screens/gameScreen";

let initialScreen = new InitialScreen();
let gameScreen = new GameScreen();

let screens: { [key: string]: BaseScreen } = {
    initialScreen,
}

let gameSound: SoundFile;
let jumpSound: SoundFile;

createP5Instance((p: p5WithSound) => {

    p.preload = () => {
        gameSound = p.loadSound('./assets/sounds/soundtrack.mp3');
        jumpSound = p.loadSound('./assets/sounds/jump.mp3');

        Object.assign(gameSound, gameSound);
        Object.assign(jumpSound, jumpSound);

        initialScreen.preload([
            './assets/background/layers/init_sky.png',
            './assets/background/layers/clouds_1.png',
            './assets/background/layers/rocks.png',
            './assets/background/layers/clouds_2.png',
            './assets/background/layers/ground_all.png',
        ]);
        p.frameRate(30);
    }

    p.setup = () => {
        p.createCanvas(p.windowWidth, p.windowHeight);
        initialScreen.setup([0, 0.5, 0, 0.3, 0.5])
        p.rectMode(p.CORNER);
        p.fill(255, 0, 0);
        p.rect(0, 0, 20, 20);

        gameScreen.setup([0, 0.1, 0, 0.3, 0.5]);
        jumpSound.loop();
    };

    p.draw = () => {
        screens[g_currentScreen].draw();
    };
});
