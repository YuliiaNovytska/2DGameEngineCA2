
class Bullet 
{
    constructor(x, y, width, height, speed, color = "white")
    {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.color = color;
    }
    
    draw(ctx) 
    {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
    
    update() 
    {
        this.y -= this.speed;
    }
}

export default Bullet
