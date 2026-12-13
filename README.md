# CA2_2DGameEngine

## Gameplay

### Goal:

The player starts in the center cell of the bottom row and can only move sideways. The player's objective is to survive waves of enemies—which spawn in random cells in the top row—and reach a score of 500 points before being defeated. When the player runs out of lives, the game ends in defeat.

### Collectibles:

Coins appear on the field every few seconds, and the player can collect them by shooting at them. Each coin adds 10 points to the player's score.

### Enemies:

Enemies appear at set intervals in random cells along the top row. There are two types of enemies: large red ones with 6 health points, and small, swift ones with 3 health points. The player must shoot them to destroy them. If an enemy reaches the bottom row of the play area before the player manages to kill it, the player loses a life.

### Bombs:

In addition to enemies, the player faces the threat of bombs that appear on the field. While they eventually disappear on their own, they will detonate—costing the player a life—if shot. Bombs also act as obstacles: the player cannot fire at enemies if a bomb is positioned between them, meaning the player must wait for the bomb to vanish if it’s blocking their line of fire.

### Totems:

Totems are positioned at the very top of the play area and are vulnerable to the player's bullets. They can withstand a hit, but will soon shatter. When a totem is destroyed, the player takes damage. To avoid hitting the totems, a player must calculate their shots carefully—ensuring they don’t fire any unnecessary rounds—while also positioning themselves precisely so as not to miss the enemies.

### Progress:

The pace of the game changes as it progresses. Each hit on the totem reduces the interval at which enemies appear, and the speed of the enemies increases every thirty points. To keep the odds of winning balanced, the player gains +1 damage upon reaching 120 points (bullet becomes green); this means it now takes 3 hits to eliminate large enemies and 2 hits to eliminate small ones. Every fiftieth point collected grants the player an extra life. All this information for the player is displayed at the bottom of the screen.

## Controls

- **Start Game:** Click the **Start** button on Loading Screen
- **Move Left:** ArrowLeft
- **Move Right:** ArrowRight
- **Fire:** Space
- **Pause/Play:** Click the **Pause** button during gameplay
