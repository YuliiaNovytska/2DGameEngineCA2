import Game from "../engine/game.js";
import Button from "./Button.js";

class LoadingScreen extends Game
{
    constructor(canvasId)
    {
        super(canvasId);
        let startBtn = new Button(800, 400, 200, 60, 'blue', "Start");
        this.addGameObject(startBtn);
        this.camera.target = startBtn;
    }
}

export default LoadingScreen
