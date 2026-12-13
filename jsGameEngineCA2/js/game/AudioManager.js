import GameObject from "../engine/gameObject.js";
import {AudioFiles} from "../engine/resources.js";

class AudioManager extends GameObject
{
    constructor(x, y)
    {
        super(x, y);
    }
    
    // Plays the matching audio and sets its volume.
    PlaySound(sound)
    {
        if(sound === "coin")
        {
            AudioFiles.coin.play();
            AudioFiles.coin.volume = 0.2; 
        }
        else if(sound === "bgm")
        {
            AudioFiles.bgm.play();
            AudioFiles.bgm.volume = 0.1; 
	}
        else if(sound === "bomb")
        {
            AudioFiles.bomb.play();
            AudioFiles.bomb.volume = 0.2; 
	}
        else if (sound === "laser")
        {
            AudioFiles.laser.play(); 
            AudioFiles.laser.volume = 0.2; 
        }
        else if (sound === "totemCrack")
        {
            AudioFiles.totemCrack.play(); 
            AudioFiles.totemCrack.volume = 0.2; 
        }
        else if (sound === "totemBreak")
        {
            AudioFiles.totemBreak.play();
            AudioFiles.totemBreak.volume = 0.2; 
        }
        else if (sound === "monsterHurt")
        {
            AudioFiles.monsterHurt.play();
            AudioFiles.monsterHurt.volume = 0.2; 
        }
    }
    
    // Pauses the matching audio (currently background music).
    PauseSound(sound)
    {
        if (sound === "bgm")
        {
            AudioFiles.bgm.pause();
        }
    }
}
export default AudioManager;