import Game from "../engine/game.js";
import Button from "./Button.js";

class LoadingScreen extends Game
{
    constructor(canvasId, isVictory = false, score = 0, isFirstStart = true)
    {
        super(canvasId);
        let startBtn = new Button(800, 400, 200, 60, 'black', "Start");
        this.addGameObject(startBtn);
        this.camera.target = startBtn;
        
        this.score = score;
        this.winScore = 500;
        this.isFirstStart = isFirstStart;
        this.isVictory = isVictory;
    }
    
    draw(ctx)
    {
        super.draw(ctx);
        this.ctx.textAlign = "center";
        this.ctx.textBaseline = "middle";
        this.ctx.font = "72px serif";
            
        if (this.isFirstStart)
        {
            this.ctx.fillStyle = "white";
            this.ctx.fillText("~Monster Shooter~", this.canvas.width / 2, 250);
        }
        else if (this.isVictory)
        {
            this.ctx.fillStyle = "gold";
            this.ctx.fillText("VICTORY!" + " (Score: " + this.score + "/" + this.winScore + ")", this.canvas.width / 2, 250);
        }
            
        else
        {
            this.ctx.fillStyle = "darkred";
            this.ctx.fillText("DEFEAT!" + " (Score: " + this.score + "/" + this.winScore + ")", this.canvas.width / 2, 250);
        }
    }
}

export default LoadingScreen
