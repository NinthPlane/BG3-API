### Description

Returns whether `_Character` is currently controlled by a player.

### Full Definitions

`query IsControlled((CHARACTER)_Character, [out](INTEGER)_IsControlled)`

### Example(s)

```
PROC
PROC_LOW_CazadorsPalace_Kennel_AstarionArrived()
AND
IsControlled((CHARACTER)_Player_Astarion, 0)
THEN
MakePlayerActive((CHARACTER)_Player_Astarion);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsControlled)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsControlled)
- [Source](https://docs.baldursgate3.game/index.php?title=IsControlled)
