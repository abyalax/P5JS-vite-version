import { pathToImages } from "../../vite-env";

export default abstract class BaseScreen {
    public abstract preload(pathsToImages: string[] | pathToImages): void;
    public abstract setup(): void;
    public abstract draw(): void;
}