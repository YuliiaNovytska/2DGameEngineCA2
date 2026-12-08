import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"

class Enemy extends GameObject
{
    constructor(x, y, w, h, img)
    {
        super(x, y);

	this.width = w;
	this.height = h;
        this.tag = "enemy";
        this.direction = 1;
	this.speed = 70;
        this.health = 7;

	this.addComponent(new Physics({x:this.speed * this.direction, y:0}, {x:0, y:0}));
        this.addComponent(new Renderer ("red", w, h, img));
    }

    update (deltaTime)
    {
	this.y += this.speed * deltaTime;
    }
}

export default Enemy