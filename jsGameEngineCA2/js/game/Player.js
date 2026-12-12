import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Input from "../engine/input.js";
import Physics from "../engine/physics.js";
import Bullet from "./Bullet.js";

class Player extends GameObject
{
    constructor(x, y, img = null)
    {
        super(x, y);
        this.addComponent(new Renderer("white", 50, 50, img));
        this.addComponent(new Input());
        this.addComponent(new Physics({ x: 0, y: 0 }, { x: 0, y: 0 }));
 
        this.x = x;
        this.y = y;
        this.width = 50;
        this.height = 50;
 
        this.leftPressed = false;
        this.rightPressed = false;
        this.spacePressed = false;
        
        this.tag = "player";
        this.score = 0;
        this.lives = 3;
        this.damage = 1;
    }

    update(deltaTime)
    {
        let cellSize = this.game.canvas.width/11;
        let rowsNum = this.game.rowsNum;
        let rightLimit = this.game.canvas.width;
 
        const input = this.getComponent(Input);
        const physics = this.getComponent(Physics);

        if (input.isKeyDown("ArrowLeft") && !this.leftPressed)
        {
            if (this.x - cellSize >= 0)
            {
                this.x -= cellSize;
            }
            this.leftPressed = true;
        }
        else if (!input.isKeyDown("ArrowLeft"))
        {
            this.leftPressed = false;
        }
        if (this.game && this.game.canvas)
        {
            rightLimit = this.game.canvas.width - this.width;
        }

        if (input.isKeyDown("ArrowRight") && !this.rightPressed)
        {
            if (this.x + cellSize <= rightLimit)
            {
            this.x += cellSize;
            }
            this.rightPressed = true;
        }
        else if (!input.isKeyDown("ArrowRight"))
        {
            this.rightPressed = false;
        }
 
        if (input.isKeyDown("Space") && !this.spacePressed)
        {
            this.fire();
            this.spacePressed = true;
        }
        else if (!input.isKeyDown("Space"))
        {
            this.spacePressed = false;
        }
 
        physics.velocity.x = 0;
        physics.velocity.y = 0;
        this.y = (rowsNum - 1) * cellSize + (cellSize - this.height) / 2;

        super.update(deltaTime);
    }
 
    fire()
    {
        if (!this.game || !Array.isArray(this.game.bullets))
            return;
        const bulletWidth = 20;
        const bulletHeight = 30;
        const bulletX = this.x + this.width / 2 - bulletWidth / 2;
        const bulletY = this.y;
        const bulletSpeed = 15;
        let bulletColor = "white";
        if(this.score >=120 || this.damage >= 2)
        {
            bulletColor = "green";
        }

        this.game.bullets.push(new Bullet(bulletX, bulletY, bulletWidth, bulletHeight, bulletSpeed, bulletColor));
    }
}
export default Player
