import GameObject from "../engine/gameObject.js"
import Level from "./Level.js"
import Renderer from "../engine/renderer.js"
import {AudioFiles} from "../engine/resources.js"
import AudioManager from "./AudioManager.js";

class Button extends GameObject
{
    constructor(x, y, w, h, color, text)
    {
        super(x, y);
    // Store button size, color, label text, and pause flag
        this.width = w;
        this.height = h;
        this.color = color;
        this.text = text;
        this.pause = false;
        this.addComponent(new Renderer(0, 0));
        this.handler = this.click.bind(this);
        document.addEventListener("click", this.handler, false);
    }
    
    // Flip the local pause flag between true and false.
    pauseGame()
    {
        this.pause = !this.pause;
    }
    
    draw(ctx)
    {
        super.draw(ctx);
        ctx.fillStyle = this.color;
        ctx.fillRect(this.game.camera.x + this.x, this.game.camera.y + this.y, this.width, this.height );
        
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "25px serif";
        ctx.fillStyle= "white";
        ctx.fillText(this.text, this.game.camera.x + this.x + this.width/2, this.game.camera.y + this.y + 25);
    }
    
    click(event)
    {
    // Get canvas position on screen and convert mouse coordinates to canvas-relative coordinates
        let rect = this.game.canvas.getBoundingClientRect();
        let width = this.width;
        let height = this.height;
        let clientX = event.x - rect.left;
        let clientY = event.y - rect.top;
    //Check if the click landed inside the button bounds.
        if (clientX > this.x && clientX <= this.x + width && clientY >= this.y && clientY <= this.y + height) 
        {
    // Start button: stop current game/screen and launch a new Level
            if(this.text === "Start")
            {
                this.game.stop();
                const level = new Level(this.game.canvas.id);
                level.start();
            }
    // Pause button: toggle game pause state and control background music.
            if (this.text === "Pause")
            {
                if (this.game.pause)
                {
    // Resume game and continue playing background music
                    this.game.pause = false;
                    this.game.audioManager.PlaySound("bgm");
                }
                else
                {
    // Pause the game loop and pause background music
                    this.game.pause = true;
                    this.game.audioManager.PauseSound("bgm");
                }
            }
        }
    }
}

export default Button