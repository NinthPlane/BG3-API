### Description

Makes a character flee from a specific object.

Parameters:

- `_FleeingCharacter`: The one who flees
- `_FleeFrom`: From whom they flee
- `_FleeRange`: How far they free

### Full Definitions

`call FleeFromObject((CHARACTER)_FleeingCharacter, (GUIDSTRING)_FleeFrom, (REAL)_FleeRange)`

### Example(s)

```
IF
DB_Is_InCombat(_Player_ShadowHeart, _Combat)
AND
DB_Is_InCombat(_Wolf, _Combat)
AND
IsTagged(_Wolf, (TAG)_WOLF, 1)
THEN
FleeFromObject(_Player_ShadowHeart, _Wolf, 10.0);
```

### See Also

- [FleeFrom](FleeFrom.md)
- [StartedFleeing](../Events/StartedFleeing.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FleeFromObject)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=FleeFromObject)
- [Source](https://docs.baldursgate3.game/index.php?title=FleeFromObject)
