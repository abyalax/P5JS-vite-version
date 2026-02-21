import 'p5'

declare global {
  var p5Instance: p5;
  var p5;
  interface Window {
    collideRectRect: (
      x: number, y: number, w: number, h: number,
      x2: number, y2: number, w2: number, h2: number
    ) => boolean;
  }
}

declare module 'p5' {
  interface p5 {
    loadSound(path: string | string[], successCallback?: (s: SoundFile) => void, errorCallback?: () => void): SoundFile;
  }

  class SoundFile {
    play(): void;
    pause(): void;
    stop(): void;
    loop(startTime?: number, rate?: number, amp?: number): void;
    setVolume(vol: number): void;
    isPlaying(): boolean;
  }
}
