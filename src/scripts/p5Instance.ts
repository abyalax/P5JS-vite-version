import p5, { SoundFile } from "p5";

export interface p5WithSound extends p5 {
    loadSound(path: string | string[], successCallback?: (s: SoundFile) => void, errorCallback?: () => void): SoundFile
}

export function createP5Instance(sketch: (p: p5WithSound) => void) {
    if (!globalThis.p5Instance) {
        globalThis.p5Instance = new p5(sketch);
    }
}

export function getP5Instance(): p5 {
    if (!globalThis.p5Instance) {
        throw new Error("p5 instance has not been initialized!");
    }
    return globalThis.p5Instance;
}
