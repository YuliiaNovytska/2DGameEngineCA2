import Game from "../engine/game.js";
import Confiner from "../engine/confiner.js";
import Player from "./Player.js";
import Bullet from "./Bullet.js";
import Enemy from "./Enemy.js";
import Collectible from "./Collectible.js";
import ParticleSystem from "../engine/particleSystem.js"
import PlayerUI from "./PlayerUI.js"
import LoadingScreen from "./LoadingScreen.js";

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
        this.addGameObject(new PlayerUI(10,10));
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, this.canvas.height, 3000, this.canvas.height);

        this.bullets = [];
        
        this.enemies = [];
        this.enemySpawnInterval = 4;
        this.enemySpawnTimer = 0;
        
        this.collectibles = [];
        this.collectibleSpawnTimer = 0;
        this.collectibleSpawnInterval = 10;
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
        
        this.updateBullets();
        this.checkBulletEnemyCollisions();
        
        this.updateEnemySpawn(this.deltaTime);
        this.checkEnemyReachedBottom();
        
        this.updateCollectibleSpawn(this.deltaTime);
        this.checkBulletCollectibleCollisions();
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
    
    updateCollectibleSpawn(deltaTime) 
    {
        this.collectibleSpawnTimer += deltaTime;
        if (this.collectibleSpawnTimer >= this.collectibleSpawnInterval) 
        {
            this.collectibleSpawnTimer = 0;
            this.spawnCollectible();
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
    
    checkEnemyReachedBottom()
    {
        for (let i = this.enemies.length - 1; i >= 0; i--)
        {
            const enemy = this.enemies[i];
            if (enemy.y + enemy.height >= this.player.y)
            {
                this.player.lives -= 1;
                this.removeGameObject(enemy);
                this.enemies.splice(i, 1);

                const ps = new ParticleSystem (enemy.x, enemy.y, 'red', 20, 1, 0.5);
                this.addGameObject(ps);
                
                if (this.player.lives <= 0)
                {
                    gameOver();
                }
            }
        }
    }
    
    checkBulletCollectibleCollisions() 
    {
        for (let i = this.bullets.length - 1; i >= 0; i--) 
        {
            const bullet = this.bullets[i];

            for (let j = this.collectibles.length - 1; j >= 0; j--) 
            {
                const collectible = this.collectibles[j];
                if (bullet.x < collectible.x + collectible.width &&
                    bullet.x + bullet.width > collectible.x &&
                    bullet.y < collectible.y + collectible.height &&
                    bullet.y + bullet.height > collectible.y) 
                {
                    this.bullets.splice(i, 1);
                    const ps = new ParticleSystem (collectible.x, collectible.y, 'yellow', 20, 1, 0.5);
                    this.addGameObject(ps);
                    this.player.score += 10;
                    console.log(this.player.score);
                    this.removeGameObject(collectible);
                    this.collectibles.splice(j, 1);
                }
            }
        }
    }
    
    spawnCollectible() 
    {
        const col = Math.floor(Math.random() * this.colsNum);
        const row = Math.floor(Math.random() * (this.rowsNum - 1));
        
        const collectibleSize = 35;
        const offsetX = (this.cellSize - collectibleSize) / 2;
        const offsetY = (this.cellSize - collectibleSize) / 2;

        const x = col * this.cellSize + offsetX;
        const y = row * this.cellSize + offsetY;

        const collectible = new Collectible(x, y, collectibleSize, collectibleSize, "gold", null);
        this.collectibles.push(collectible);
        this.addGameObject(collectible);
    }
    
    gameOver()
    {
        const loadingScreen = new LoadingScreen(this.canvas.id);
        loadingScreen.start();
    }

}

export default Level;