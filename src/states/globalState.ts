import Character from "../scripts/game/character";

export let g_character: Character;
export let g_currentScreen: string = "initialScreen";
export let g_isGameOver: boolean = false;

export function setCharacter(character: any) {
    g_character = character;
}

export function setCurrentScreen(screen: string) {
    g_currentScreen = screen;
}

export function setGameOver(isGameOver: boolean) {
    g_isGameOver = isGameOver;
}