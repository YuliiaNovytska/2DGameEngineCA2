// Create an Images object to hold the Image instances for the player and the enemy.
const Images = 
    {
    collectible: new Image(),
    bomb: new Image(),
    bigEnemy: new Image(),
    smallEnemy: new Image(),
    totem: new Image(),
    };

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = 
    {
    coin: new Audio(),
    bgm: new Audio(),
    laser: new Audio(),
    bomb: new Audio(),
    totemCrack: new Audio(),
    totemBreak: new Audio(),
    monsterHurt: new Audio(),
    };

AudioFiles.coin.src = './resources/audio/coin.mp3';
AudioFiles.bgm.src = './resources/audio/bgm.mp3';
AudioFiles.laser.src = './resources/audio/laser.mp3';
AudioFiles.bomb.src = './resources/audio/bomb.mp3';
AudioFiles.totemCrack.src = './resources/audio/totemCrack.mp3';
AudioFiles.totemBreak.src = './resources/audio/totemBreak.mp3';
AudioFiles.monsterHurt.src = './resources/audio/monsterHurt.mp3';

Images.bomb.src = './resources/images/player/bomb.png';
Images.smallEnemy.src = './resources/images/enemy/smallEnemy.png';
Images.bigEnemy.src = './resources/images/enemy/bigEnemy.png';
Images.collectible.src = "./resources/images/collectible/CoinSprite.png";
Images.totem.src = "./resources/images/player/totem.png";

// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
