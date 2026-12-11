### Description

Checks if `_Object` is immune to fall damage.

- `_Target` can be a `CHARACTER` or `ITEM`.
- `_Bool`: 0 for false, 1, for true.

### Full Definitions

`query IsImmuneToFallDamage((GUIDSTRING)_Object, [out](INTEGER)_Bool)`

### Example(s)

```
IF
ObjectTimerFinished((CHARACTER)_Character, "UnderdarkEntrance_EnteredTrigger")
AND
DB_FOR_Bottomless_UnderdarkEntrance_Entered(_Character)
AND
IsInTrigger(_Character, _UnderdarkEntrance, 1)
AND
IsImmuneToFallDamage(_Character, 0)
AND
HasActiveStatus(_Character, "FLY", 0)
THEN
PROC_FOR_Bottomless_UnderdarkEntrance_DoDamage((CHARACTER)_Character);
```

### See Also

- [IsImmuneToStatus](IsImmuneToStatus.md)
- [IsImmuneToStatusGroup](IsImmuneToStatusGroup.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsImmuneToFallDamage)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsImmuneToFallDamage)
- [Source](https://docs.baldursgate3.game/index.php?title=IsImmuneToFallDamage)
