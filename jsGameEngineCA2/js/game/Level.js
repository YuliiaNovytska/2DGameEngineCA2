import Game from "../engine/game.js";
import Confiner from "../engine/confiner.js";
import Player from "./Player.js";
import Bullet from "./Bullet.js";
import Enemy from "./Enemy.js";

class Level extends Game 
{
    constructor(canvasName) 
    {
        super(canvasName);
        this.cellSize = this.canvas.width / 11;
        this.colsNum = this.canvas.width / this.cellSize;
        this.rowsNum = this.canvas.height / this.cellSize;
        
        const playerSize = 50;
        const offset = (this.cellSize - playerSize) / 2;
 
        this.player = new Player(5 * this.cellSize + offset, (this.rowsNum - 1) * this.cellSize + offset, null);
        this.addGameObject(this.player);
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, this.canvas.height, 3000, this.canvas.height);

        this.bullets = [];
        
        this.enemies = [];
        this.enemySpawnInterval = 4;
        this.enemySpawnTimer = 0;
        this.nextEnemyCol = 0;
    }

    draw() 
    {
        this.camera.x = 0;
        this.camera.y = 0;
        super.draw();

        for (let i = 0; i < this.bullets.length; i++) 
        {
            this.bullets[i].draw(this.ctx);
        }
    }

    update()
    {
        super.update();
        this.updateEnemySpawn(this.deltaTime);
        this.updateBullets();
        this.checkBulletEnemyCollisions();
    }

    updateEnemySpawn(deltaTime) 
    {
        this.enemySpawnTimer += deltaTime;
        if (this.enemySpawnTimer >= this.enemySpawnInterval) 
        {
            this.enemySpawnTimer = 0;
            this.spawnEnemy();
        }
    }

    updateBullets() 
    {
        for (let i = this.bullets.length - 1; i >= 0; i--) 
        {
            const bullet = this.bullets[i];
            bullet.update();

            if (bullet.y + bullet.height < 0) 
            {
                this.bullets.splice(i, 1);
            }
        }
    }

    checkBulletEnemyCollisions() 
    {
        for (let i = this.bullets.length - 1; i >= 0; i--) 
        {
            const bullet = this.bullets[i];

            for (let j = this.enemies.length - 1; j >= 0; j--) 
            {
                const enemy = this.enemies[j];
                if (bullet.x < enemy.x + enemy.width &&
                    bullet.x + bullet.width > enemy.x &&
                    bullet.y < enemy.y + enemy.height &&
                    bullet.y + bullet.height > enemy.y) 
                {
                    this.bullets.splice(i, 1);
                    enemy.health -= 1;
                    if (enemy.health < 0)
                    {
                        this.removeGameObject(enemy);
                        this.enemies.splice(j, 1);
                    }
                    break;
                }
            }
        }
    }

    spawnEnemy() 
    {
        const col = Math.floor(Math.random() * this.colsNum);
        const enemySize = 60;
        const offsetX = (this.cellSize - enemySize) / 2;
        const offsetY = (this.cellSize - enemySize) / 2;

        const x = col * this.cellSize + offsetX;
        const y = offsetY;

        const enemy = new Enemy(x, y, enemySize, enemySize, null);
        this.enemies.push(enemy);
        this.addGameObject(enemy);
    }
}

export default Level;