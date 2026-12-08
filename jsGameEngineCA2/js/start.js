// Import the Level class from './game/level.js'.
import Level from './game/level.js';
import LoadingScreen from './game/LoadingScreen.js';

// Create a new instance of the Level class with 'gameCanvas' as the canvas ID.
const game = new LoadingScreen ('gameCanvas');

// Start the game by calling the start method of the Level instance.
game.start();

document.onvisibilitychange = async (evt) => {
    game.hide();

};