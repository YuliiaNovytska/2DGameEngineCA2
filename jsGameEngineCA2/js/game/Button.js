import GameObject from "../engine/gameObject.js"
import Level from "./Level.js"
import Renderer from "../engine/renderer.js"

class Button extends GameObject
{
    constructor(x, y, w, h, color, text)
    {
        super(x, y);
        this.width = w;
        this.height = h;
        this.color = color;
        this.text = text;
        this.pause = false;
        this.addComponent(new Renderer(0, 0));
        this.handler = this.click.bind(this);
        document.addEventListener("click", this.handler, false);
    }
    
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
        let rect = this.game.canvas.getBoundingClientRect();
        let width = this.width;
        let height = this.height;
        let clientX = event.x - rect.left;
        let clientY = event.y - rect.top;

        if (clientX > this.x && clientX <= this.x + width && clientY >= this.y && clientY <= this.y + height) 
        {
            if(this.text === "Start")
            {
                this.game.stop();
                const level = new Level(this.game.canvas.id);
                level.start();
            }
            if (this.text === "Pause")
            {
                if (this.game.pause)
                {
                    this.game.pause = false;
                    this.game.audioManager.PlaySound("bgm");
                }
                else
                {
                    this.game.pause = true;
                    this.game.audioManager.PauseSound("bgm");
                }
            }
        }
    }
}

export default Button