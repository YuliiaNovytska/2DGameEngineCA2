import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"

class Enemy extends GameObject
{
    constructor(x, y, w, h, color, img)
    {
        super(x, y);

	this.width = w;
	this.height = h;
        this.color = color;
        this.tag = "enemy";
        this.direction = 1;
	this.speed = 70;
        this.health = 6;

	this.addComponent(new Physics({x:this.speed * this.direction, y:0}, {x:0, y:0}));
        this.addComponent(new Renderer(this.color, w, h, img));
    }

    update (deltaTime)
    {
	this.y += this.speed * deltaTime;
    }
}

export default Enemy