### Description

A query to check if a specific entity is set to be dropped on death.

### Full Definitions

`query IsDroppedOnDeath((GUIDSTRING)_Entity, [out](INTEGER)_Bool)`

### Example(s)

```
IF
AddedTo(_Entity, _NPC, _)
AND
IsDroppedOnDeath(_Entity, _CurrentBool)
THEN
SetIsDroppedOnDeath(_Entity, _NewBool)
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsDroppedOnDeath)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsDroppedOnDeath)
- [Source](https://docs.baldursgate3.game/index.php?title=IsDroppedOnDeath)
