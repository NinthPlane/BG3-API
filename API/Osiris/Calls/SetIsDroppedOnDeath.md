### Description

Sets a specific item to either be dropped on death of the holder or to not be dropped on death.

### Full Definitions

`call SetIsDroppedOnDeath((GUIDSTRING)_Entity, (INTEGER)_Bool)`

### Example(s)

```
IF
AddedTo(_Entity, _NPC, _)
AND
IsDroppedOnDeath(_Entity, _CurrentBool)
THEN
SetIsDroppedOnDeath(_Entity, _NewBool);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetIsDroppedOnDeath)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetIsDroppedOnDeath)
- [Source](https://docs.baldursgate3.game/index.php?title=SetIsDroppedOnDeath)
