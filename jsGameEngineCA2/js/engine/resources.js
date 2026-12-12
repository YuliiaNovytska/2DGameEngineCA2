// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  //player: new Image(), // The Image instance for the player.
  collectible: new Image(),// The Image instance for the enemy.
  bomb: new Image(),
  bigEnemy: new Image(),
  smallEnemy: new Image(),
  totem: new Image(),
};

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  jump: './resources/audio/jump.mp3', // The file path of the jump sound.
  collect: './resources/audio/collect.mp3', // The file path of the collect sound.
  // Add more audio file paths as needed
};

// Set the source of the player image.
//Images.player.src = './resources/images/player/player.png'; // Update the image path
Images.bomb.src = './resources/images/player/bomb.png';

// Set the source of the enemy image.
Images.smallEnemy.src = './resources/images/enemy/smallEnemy.png'; // Update the image path
Images.bigEnemy.src = './resources/images/enemy/bigEnemy.png';
Images.collectible.src = "./resources/images/collectible/CoinSprite.png";
Images.totem.src = "./resources/images/player/totem.png";
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
