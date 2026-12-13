import Game from "../engine/game.js";
import Confiner from "../engine/confiner.js";
import Player from "./Player.js";
import Bullet from "./Bullet.js";
import Enemy from "./Enemy.js";
import Collectible from "./Collectible.js";
import ParticleSystem from "../engine/particleSystem.js";
import PlayerUI from "./PlayerUI.js";
import LoadingScreen from "./LoadingScreen.js";
import Totem from "./Totem.js";
import Bomb from "./Bomb.js";
import Button from "./Button.js";
import {Images, AudioFiles} from "../engine/resources.js";
import AudioManager from "./AudioManager.js";

class Level extends Game 
{
    constructor(canvasName) 
    {
        super(canvasName);
        
        // Divide the screen width by 11 to determine the size of a single grid cell, and calculate the number of rows and columns
        this.cellSize = this.canvas.width / 11;
        this.colsNum = this.canvas.width / this.cellSize;
        this.rowsNum = this.canvas.height / this.cellSize;
        
        // Set the player's size and an offset to position them exactly in the center of the cell
        const playerSize = 50;
        const offset = (this.cellSize - playerSize) / 2;
 
        // Add a player in the bottom row, in the center cell
        this.player = new Player(5 * this.cellSize + offset, (this.rowsNum - 1) * this.cellSize + offset, null);
        this.addGameObject(this.player);
        
        // Add the player UI
        this.addGameObject(new PlayerUI(760, 860));
      
        // Create an Audio Manager, add it as a game object to play the background music
        this.audioManager = new AudioManager();
        this.addGameObject(this.audioManager);
        this.audioManager.PlaySound("bgm");
        
        // Set the camera
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, this.canvas.height, 3000, this.canvas.height);

        //Bullets Array
        this.bullets = [];
        
        //Enemies Array, their spawn interval and timer
        this.enemies = [];
        this.enemySpawnInterval = 3;
        this.enemySpawnTimer = 0;
        
        //Collectibles Array, their spawn interval and timer
        this.collectibles = [];
        this.collectibleSpawnTimer = 0;
        this.collectibleSpawnInterval = 10;
        
        //Bombs Array, their spawn interval and timer
        this.bombs = [];
        this.bombSpawnTimer = 0;
        this.bombSpawnInterval = 20;
        
        //Create the Pause Button
        let pauseButton = new Button(this.canvas.width - 120, 830, 100, 50, "gray", "Pause");
        this.addGameObject(pauseButton);
        
        // Game-over and victory flags, and the target score for winning
        this.isGameOver = false;
        this.isVictory = false;
        this.winScore = 500;
        
        // Calculate the sizes and offsets for the totems to position them in the top row
        const totemW = 120;
        const totemH = 65;
        const offsetX = (this.cellSize - totemW) / 2;
        const offsetY = (this.cellSize - totemW) / 2 - 25;
        
        // Create one totem in each of the 11 columns at the top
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
        // Lock the camera at zero coordinates
        this.camera.x = 0;
        this.camera.y = 0;
        
        super.draw();
        // Draw each bullet from the bullets array onto the canvas
        for (let i = 0; i < this.bullets.length; i++) 
        {
            this.bullets[i].draw(this.ctx);
        }
    }
    
    //Main Update cycle
    update()
    {
        super.update();
        
        this.updateBullets();
        this.updateEnemySpawn(this.deltaTime);
        this.updateCollectibleSpawn(this.deltaTime);
        this.updateBombSpawn(this.deltaTime);
        
        this.checkBulletEnemyCollisions();
        this.checkBulletTotemCollisions();
        this.checkBulletCollectibleCollisions();
        this.checkBulletBombCollisions();
        this.checkEnemyReachedBottom();
        
        this.removeBomb(this.deltaTime);
        this.checkWinCondition();
    }

    // Updates the position of all bullets and removes those that have flown off the top edge of the screen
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

    // Increments the enemy timer and creates a new enemy when an interval has passed
    updateEnemySpawn(deltaTime) 
    {
        this.enemySpawnTimer += deltaTime;
        if (this.enemySpawnTimer >= this.enemySpawnInterval) 
        {
            this.enemySpawnTimer = 0;
            this.spawnEnemy();
        }
    }
    
    // Increments the coin timer and creates a new coin when an interval has passed
    updateCollectibleSpawn(deltaTime) 
    {
        this.collectibleSpawnTimer += deltaTime;
        if (this.collectibleSpawnTimer >= this.collectibleSpawnInterval) 
        {
            this.collectibleSpawnTimer = 0;
            this.spawnCollectible();
        }
    }
    
    // Increments the bomb timer and creates a new coin when an interval has passed
    updateBombSpawn(deltaTime) 
    {
        this.bombSpawnTimer += deltaTime;
        if (this.bombSpawnTimer >= this.bombSpawnInterval) 
        {
            this.bombSpawnTimer = 0;
            this.spawnBomb();
        }
    }
    
    // Checks for collisions between bullets and enemies, deals damage, and removes defeated enemies
    checkBulletEnemyCollisions() 
    {
        for (let i = this.bullets.length - 1; i >= 0; i--) 
        {
            const bullet = this.bullets[i];

            for (let j = this.enemies.length - 1; j >= 0; j--) 
            {
                const enemy = this.enemies[j];
                
    // Check for intersection between the bullet and enemy rectangles
                if (bullet.x < enemy.x + enemy.width &&
                    bullet.x + bullet.width > enemy.x &&
                    bullet.y < enemy.y + enemy.height &&
                    bullet.y + bullet.height > enemy.y) 
                {
    // Remove the bullet that hit
                    this.bullets.splice(i, 1);
    // When the score is 120 or higher, increase the player's damage to 2
                    if(this.player.score >= 120)
                    {
                        this.player.damage = 2;
                    }
    // Reduce the enemy's health and if it reaches zero, create a particle effect, play a sound, and remove the enemy
                    enemy.health -= this.player.damage;
                    if (enemy.health <= 0)
                    {
                        const ps = new ParticleSystem (enemy.x + 50, enemy.y + 50, 'red', 20, 1, 0.5);
                        this.addGameObject(ps);
                        this.audioManager.PlaySound("monsterHurt");
                        this.removeGameObject(enemy);
                        this.enemies.splice(j, 1);
                    }
                    break;
                }
            }
        }
    }
    // Checks for collisions between bullets and totems, depletes their durability, and accelerates enemy spawning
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
    // Remove the bullet, play a cracking sound, and reduce the totem's durability
                    this.bullets.splice(i, 1);
                    
                    this.audioManager.PlaySound("totemCrack");
                    totem.health -= 1;
    // Each hit on the totem reduces the enemy spawn interval down to a minimum of 0.2 seconds
                    if (this.enemySpawnInterval > 0.2)
                    {
                        this.enemySpawnInterval -= 0.1;
                    }
    // Add particles upon impact with the totem
                    const ps = new ParticleSystem (totem.x + 50, totem.y + 20, 'green', 20, 1, 0.5);
                    this.addGameObject(ps);
    // If the totem is destroyed destruction sound plays, remove the totem, and player loses a life
                    if (totem.health <= 0)
                    {
                        this.audioManager.PlaySound("totemBreak");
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
    // Checks for collisions between bullets and coins, awards points, grants an extra life, and plays a sound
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
    // Remove the bullet and create particles
                    this.bullets.splice(i, 1);
                    const ps = new ParticleSystem (collectible.x + 20, collectible.y + 10, 'gold', 20, 1, 0.5);
                    this.addGameObject(ps);
    // Add 10 points, and for every 50 points, grant the player +1 life
                    this.player.score += 10;
                    if (this.player.score % 50 == 0)
                    {
                        this.player.lives += 1;
                    }
                    this.audioManager.PlaySound("coin");
                    this.removeGameObject(collectible);
    //Remove the coin
                    this.collectibles.splice(j, 1);
                }
            }
        }
    }
    
    // Checks for collisions between bullets and coins, triggers an explosion, particles, loss of life, and an explosion sound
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
    // Remove the bullet, trigger a large particle effect, and remove the bomb
                    this.bullets.splice(i, 1);
                    //constructor(x, y, color, count, lifeDuration, emitDuration)
                    const ps = new ParticleSystem (bomb.x, bomb.y, 'black', 100, 1, 3);
                    this.addGameObject(ps);
                    this.removeGameObject(bomb);
    // Deduct a life from the player, end the game if lives = 0, and play the bomb sound
                    this.player.lives -=1;
                    if (this.player.lives <= 0)
                    {
                        this.gameOver();
                    }
                    this.audioManager.PlaySound("bomb");
                    this.bombs.splice(j, 1);
                }
            }
        }
    }
    
    // Checks if any enemy has reached the player's position at the bottom of the screen
    checkEnemyReachedBottom()
    {
        for (let i = this.enemies.length - 1; i >= 0; i--)
        {
            const enemy = this.enemies[i];
    // If enemy and player "y" collide subtract a life, remove the enemy, and display particles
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
    
    // Spawns enemies in the top row
    spawnEnemy() 
    {
        let spawnNum = 1;
        
        // On every hundredth point 1 or 2 enemies at a time can spawn
        if (this.player.score != 0 && this.player.score % 100 == 0)
        {
            spawnNum = Math.floor(Math.random() * 2) + 1;
        }
        
        for (let i = 0; i < spawnNum; i++)
        {
    // Select a random column, with a 40% probability, make the enemy fast
            const col = Math.floor(Math.random() * this.colsNum);
            const fastEnemy = Math.random() < 0.4;
    // Default parameters for a standard enemy
            let enemySize = 100;
            let enemyColor = 'red';
            let enemyImg = Images.bigEnemy;
    // Parameters for a faster enemy
            if (fastEnemy) 
            {
                enemySize = 80;
                enemyColor = 'crimson';
                enemyImg = Images.smallEnemy;
            }
    // Center the enemy within the selected cell in the top row
            const offsetX = (this.cellSize - enemySize) / 2;
            const offsetY = (this.cellSize - enemySize) / 2;
            const x = col * this.cellSize + offsetX;
            const y = offsetY;
            
            const enemy = new Enemy(x, y, enemySize, enemySize, enemyColor, enemyImg);
    // Buff the fast enemy's health and speed
            if (fastEnemy) 
            {
                enemy.health = 3;
                enemy.speed = 120;
            }
    // Every 30 points slightly increase the speed of the enemies that appear
            if (this.player.score % 30 == 0)
            {
                enemy.speed += 12;
            }

            this.enemies.push(enemy);
            this.addGameObject(enemy);
        }
    }
    // Creates a collectible coin in a random cell on the game board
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
    // Creates a bomb with a lifespan in a random cell on the field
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
    // Reduces the life timer of each bomb and removes those that have expired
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
    // Handles a loss, pauses the music, stops the game loop, and opens the loading screen with the result
    gameOver()
    {
        if (this.isGameOver)
        {
            return;
        }
        if (this.audioManager)
        {
            this.audioManager.PauseSound("bgm");
        }
        this.isGameOver = true;
        this.stop();
        const loadingScreen = new LoadingScreen(this.canvas.id, false, this.player.score, false);
        loadingScreen.start();
    }
    // Checks the win condition based on points. If a win occurs, it stops the game and the music
    checkWinCondition()
    {
        if (this.isVictory || this.isGameOver)
        {
            return;
        }

        if (this.player.score >= this.winScore)
        {
            if (this.audioManager)
            {
                this.audioManager.PauseSound("bgm");
            }
            this.isVictory = true;
            this.stop();
            const loadingScreen = new LoadingScreen(this.canvas.id, true, this.player.score, false);
            loadingScreen.start();
        }
    }
}

export default Level;