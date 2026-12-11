### Description

Prevent an NPC from reacting to a particular criminal for all currently ongoing disturbances/crimes.

Parameters:

- `_Criminal`: the criminal to ignore
- `_NPC`: the NPC that should ignore the criminal
- `_IgnoreDuration`: the number of seconds during which the NPC should ignore the crimes for criminal. If smaller than 0, they will ignore them forever.

### Further Information

This call does not affect disturbances/crimes that get registered afterwards.

The main purpose is for bribed NPCs to temporarily ignore all other crimes a player may have committed before, to prevent them from immediately confronting the player again after getting bribed.

### Full Definitions

`call CrimeIgnoreAllCrimesForCriminal((GUIDSTRING)_Criminal, (GUIDSTRING)_NPC, (INTEGER)_IgnoreDuration)`

### Example(s)

```
PROC
PROC_CrimeBribedGuards((CHARACTER)_NPC,(CHARACTER)_Player)
THEN
CrimeIgnoreAllCrimesForCriminal(_Player,_NPC,300000);
IgnoreCrimesInRadiusWithTagsForDuration(_Player,20.0,"GUARD",300000);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeIgnoreAllCrimesForCriminal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeIgnoreAllCrimesForCriminal)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeIgnoreAllCrimesForCriminal)
