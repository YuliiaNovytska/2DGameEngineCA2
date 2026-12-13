import Game from "../engine/game.js";
import Button from "./Button.js";

class LoadingScreen extends Game
{
    constructor(canvasId, isVictory = false, score = 0, isFirstStart = true)
    {
        super(canvasId);
    // Create the "Start" button
        let startBtn = new Button(800, 400, 200, 60, 'black', "Start");
        this.addGameObject(startBtn);
    // Point the camera at the Start button.
        this.camera.target = startBtn;
    // Store the player's score, the target score to win and screen mode flags.
        this.score = score;
        this.winScore = 500;
        this.isFirstStart = isFirstStart;
        this.isVictory = isVictory;
    }
    
    draw(ctx)
    {
        super.draw(ctx);
        
    // Center the text and set the font size
        this.ctx.textAlign = "center";
        this.ctx.textBaseline = "middle";
        this.ctx.font = "72px serif";
        
    // Show the game title on the launch screen.
        if (this.isFirstStart)
        {
            this.ctx.fillStyle = "white";
            this.ctx.fillText("~Monster Shooter~", this.canvas.width / 2, 250);
        }
    // Show the victory message with the current score out of the win target
        else if (this.isVictory)
        {
            this.ctx.fillStyle = "gold";
            this.ctx.fillText("VICTORY!" + " (Score: " + this.score + "/" + this.winScore + ")", this.canvas.width / 2, 250);
        }
    // Otherwise show the defeat message with the player's final score
        else
        {
            this.ctx.fillStyle = "darkred";
            this.ctx.fillText("DEFEAT!" + " (Score: " + this.score + "/" + this.winScore + ")", this.canvas.width / 2, 250);
        }
    }
}

export default LoadingScreen
