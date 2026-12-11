### Description

Gives the player's party experience points based on the set amount.

### Full Definitions

`call AddExplorationExperience((CHARACTER)_Character, (INTEGER)_Gain)`

### Example(s)

```
IF
Died(_Bottomless_SpiderQueen)
AND
QRY_OnlyOnce("FOR_Bottomless_GiveXP")
AND
DB_Players(_Player)
THEN
AddExplorationExperience(_Player, 250);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddExplorationExperience)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddExplorationExperience)
- [Source](https://docs.baldursgate3.game/index.php?title=AddExplorationExperience)
