import Game from "../engine/game.js";
import Confiner from "../engine/confiner.js";
import Player from "./Player.js";
import Bullet from "./Bullet.js";
import Enemy from "./Enemy.js";
import Collectible from "./Collectible.js";
import ParticleSystem from "../engine/particleSystem.js"
import PlayerUI from "./PlayerUI.js"
import LoadingScreen from "./LoadingScreen.js";
import Totem from "./Totem.js"
import Bomb from "./Bomb.js"
import Button from "./Button.js"
import {Images} from "../engine/resources.js"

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
        this.addGameObject(new PlayerUI(760, 860));
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, this.canvas.height, 3000, this.canvas.height);

        this.bullets = [];
        
        this.enemies = [];
        this.enemySpawnInterval = 3;
        this.enemySpawnTimer = 0;
        
        this.collectibles = [];
        this.collectibleSpawnTimer = 0;
        this.collectibleSpawnInterval = 10;
        
        this.bombs = [];
        this.bombSpawnTimer = 0;
        this.bombSpawnInterval = 20;
        
        let pauseButton = new Button(this.canvas.width - 120, 830, 100, 50, "gray", "Pause");
        this.addGameObject(pauseButton);
        
        this.isGameOver = false;
        this.isVictory = false;
        this.winScore = 500;
                
        const totemW = 120;
        const totemH = 65;
        const offsetX = (this.cellSize - totemW) / 2;
        const offsetY = (this.cellSize - totemW) / 2 - 25;
        
        this.totems = [
                        new Totem(0 * this.cellSize + offsetX, offsetY, totemW, totemH, "purple", Images.totem),
                        new Totem(1 * this.cellSize + offsetX, offsetY, totemW, totemH, "purple", Images.totem),
                        new Totem(2 * this.cellSize + offsetX, offsetY, totemW, totemH, "purple", Images.totem),
                        new Totem(3 * this.cellSize + offsetX, offsetY, totemW, totemH, "purple", Images.totem),
                        new Totem(4 * this.cellSize + offsetX, offsetY, totemW, totemH, "purple", Images.totem),
                        new Totem(5 * this.cellSize + offsetX, offsetY, totemW, totemH, "purple", Images.totem),
                        new Totem(6 * this.cellSize + offsetX, offsetY, totemW, totemH, "purple", Images.totem),
                        new Totem(7 * this.cellSize + offsetX, offsetY, totemW, totemH, "purple", Images.totem),
                        new Totem(8 * this.cellSize + offsetX, offsetY, totemW, totemH, "purple", Images.totem),
                        new Totem(9 * this.cellSize + offsetX, offsetY, totemW, totemH, "purple", Images.totem),
                        new Totem(10 * this.cellSize + offsetX, offsetY, totemW, totemH, "purple", Images.totem),
                      ];
        
        for (const t of this.totems)
        {
            this.addGameObject(t);
        }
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
        this.checkBulletTotemCollisions();
        
        this.updateEnemySpawn(this.deltaTime);
        this.checkEnemyReachedBottom();
        
        this.updateCollectibleSpawn(this.deltaTime);
        this.checkBulletCollectibleCollisions();
        
        this.updateBombSpawn(this.deltaTime);
        this.checkBulletBombCollisions();
        this.removeBomb(this.deltaTime);
        
        this.checkWinCondition();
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
    
    updateBombSpawn(deltaTime) 
    {
        this.bombSpawnTimer += deltaTime;
        if (this.bombSpawnTimer >= this.bombSpawnInterval) 
        {
            this.bombSpawnTimer = 0;
            this.spawnBomb();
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
                    if(this.player.score >= 120)
                    {
                        //this.totem.health +=1;
                        this.player.damage = 2;
                    }
                    enemy.health -= this.player.damage;
                    if (enemy.health <= 0)
                    {
                        const ps = new ParticleSystem (enemy.x + 50, enemy.y + 50, 'red', 20, 1, 0.5);
                        this.addGameObject(ps);
                        this.removeGameObject(enemy);
                        this.enemies.splice(j, 1);
                    }
                    break;
                }
            }
        }
    }
    
    checkBulletTotemCollisions() 
    {
        for (let i = this.bullets.length - 1; i >= 0; i--) 
        {
            const bullet = this.bullets[i];

            for (let j = this.totems.length - 1; j >= 0; j--) 
            {
                const totem = this.totems[j];
                if (bullet.x < totem.x + totem.width &&
                    bullet.x + bullet.width > totem.x &&
                    bullet.y < totem.y + totem.height &&
                    bullet.y + bullet.height > totem.y) 
                {
                    this.bullets.splice(i, 1);
                    
                    totem.health -= 1;
                    
                    if (this.enemySpawnInterval > 0.2)
                    {
                        this.enemySpawnInterval -= 0.1;
                    }
                    const ps = new ParticleSystem (totem.x + 50, totem.y + 20, 'green', 20, 1, 0.5);
                    this.addGameObject(ps);
                    if (totem.health <= 0)
                    {
                        this.removeGameObject(totem);
                        this.totems.splice(j, 1);
                        this.player.lives -= 1;
                        if (this.player.lives <= 0)
                        {
                            this.gameOver();
                        }
                    }
                    break;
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
                    const ps = new ParticleSystem (collectible.x + 20, collectible.y + 10, 'gold', 20, 1, 0.5);
                    this.addGameObject(ps);
                    this.player.score += 10;
                    if (this.player.score % 50 == 0)
                    {
                        this.player.lives += 1;
                    }
                    this.removeGameObject(collectible);
                    this.collectibles.splice(j, 1);
                }
            }
        }
    }
    
    checkBulletBombCollisions()
    {
        for (let i = this.bullets.length - 1; i >= 0; i--) 
        {
            const bullet = this.bullets[i];

            for (let j = this.bombs.length - 1; j >= 0; j--) 
            {
                const bomb = this.bombs[j];
                if (bullet.x < bomb.x + bomb.width &&
                    bullet.x + bullet.width > bomb.x &&
                    bullet.y < bomb.y + bomb.height &&
                    bullet.y + bullet.height > bomb.y) 
                {
                    this.bullets.splice(i, 1);
                    //constructor(x, y, color, count, lifeDuration, emitDuration)
                    const ps = new ParticleSystem (bomb.x, bomb.y, 'black', 100, 1, 3);
                    this.addGameObject(ps);
                    this.removeGameObject(bomb);
                    this.player.lives -=1;
                    if (this.player.lives <= 0)
                    {
                        this.gameOver();
                    }
                    this.bombs.splice(j, 1);
                }
            }
        }
    }
    
    checkEnemyReachedBottom()
    {
        for (let i = this.enemies.length - 1; i >= 0; i--)
        {
            const enemy = this.enemies[i];
            if (enemy.y + enemy.height >= this.player.y + 20)
            {
                this.player.lives -= 1;
                this.removeGameObject(enemy);
                this.enemies.splice(i, 1);

                const ps = new ParticleSystem (enemy.x, enemy.y, 'red', 20, 1, 0.5);
                this.addGameObject(ps);
                
                if (this.player.lives <= 0)
                {
                    this.gameOver();
                }
            }
        }
    }
    
    spawnEnemy() 
    {
        let spawnNum = 1;
        
        if (this.player.score != 0 && this.player.score % 100 == 0)
        {
            spawnNum = Math.floor(Math.random() * 2) + 1;
        }
        
        for (let i = 0; i < spawnNum; i++)
        {
            const col = Math.floor(Math.random() * this.colsNum);
            const fastEnemy = Math.random() < 0.4;

            let enemySize = 100;
            let enemyColor = 'red';
            let enemyImg = Images.bigEnemy;

            if (fastEnemy) 
            {
                enemySize = 80;
                enemyColor = 'crimson';
                enemyImg = Images.smallEnemy;
            }

            const offsetX = (this.cellSize - enemySize) / 2;
            const offsetY = (this.cellSize - enemySize) / 2;
            const x = col * this.cellSize + offsetX;
            const y = offsetY;
            
            const enemy = new Enemy(x, y, enemySize, enemySize, enemyColor, enemyImg);

            if (fastEnemy) 
            {
                enemy.health = 3;
                enemy.speed = 120;
            }

            if (this.player.score % 30 == 0)
            {
                enemy.speed += 12;
            }

            this.enemies.push(enemy);
            this.addGameObject(enemy);
        }
    }
    
    spawnCollectible() 
    {
        const col = Math.floor(Math.random() * this.colsNum);
        const row = Math.floor(Math.random() * (this.rowsNum - 1));
        
        const collectibleSize = 65;
        const offsetX = (this.cellSize - collectibleSize) / 2;
        const offsetY = (this.cellSize - collectibleSize) / 2;

        const x = col * this.cellSize + offsetX;
        const y = row * this.cellSize + offsetY;

        const collectible = new Collectible(x, y, collectibleSize, collectibleSize, "gold", Images.collectible);
        this.collectibles.push(collectible);
        this.addGameObject(collectible);
    }
    
    spawnBomb() 
    {
        const col = Math.floor(Math.random() * this.colsNum);
        const row = Math.floor(Math.random() * (this.rowsNum - 1));
        
        const bombSize = 75;
        const offsetX = (this.cellSize - bombSize) / 2;
        const offsetY = (this.cellSize - bombSize) / 2;

        const x = col * this.cellSize + offsetX;
        const y = row * this.cellSize + offsetY;

        const bomb = new Bomb(x, y, bombSize, bombSize, "black", Images.bomb);
        bomb.lifeTime = 9;
        this.bombs.push(bomb);
        this.addGameObject(bomb);
    }
    
    removeBomb(deltaTime)
    {
        for (let i = this.bombs.length - 1; i >= 0; i--)
        {
            const bomb = this.bombs[i];
            bomb.lifeTime -= deltaTime;

            if (bomb.lifeTime <= 0)
            {
                this.removeGameObject(bomb);
                this.bombs.splice(i, 1);
            }
        }
    }
    
    gameOver()
    {
        if (this.isGameOver)
        {
            return;
        }
        this.isGameOver = true;
        this.stop();
        const loadingScreen = new LoadingScreen(this.canvas.id, false, this.player.score, false);
        loadingScreen.start();
    }
    
    checkWinCondition()
    {
        if (this.isVictory || this.isGameOver)
        {
            return;
        }

        if (this.player.score >= this.winScore)
        {
            this.isVictory = true;
            this.stop();
            const loadingScreen = new LoadingScreen(this.canvas.id, true, this.player.score, false);
            loadingScreen.start();
        }
    }
}

export default Level;