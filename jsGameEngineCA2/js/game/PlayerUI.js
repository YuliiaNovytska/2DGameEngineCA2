import GameObject from "../engine/gameObject.js"
import UI from "../engine/ui.js"

import Renderer from "../engine/renderer.js"
import Input from "../engine/input.js"
import Physics from "../engine/physics.js"
import ParticleSystem from "../engine/particleSystem.js"

class playerUI extends GameObject
{
    constructor(x, y)
    {
        super(x, y);
        this.uiComp = new UI ("lives: 3", x, y);
        this.addComponent(this.uiComp);
        this.winScore = 500;
    }
    update (deltaTime)
    {
        let player = this.game.gameObjects.filter((obj) => obj.tag == "player")[0];
        this.uiComp.setText("Health: " + player.lives + "   |  Score: " + player.score + "/" + this.winScore + "   |   Damage: " + player.damage);
        super.update(deltaTime);
    }
}
export default playerUI