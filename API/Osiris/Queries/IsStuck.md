### Description

Returns whether `_Item` is in a stuck state. Stuck condition is caused by certain statuses: **PETRIFIED**, **FROZEN**, etc.

### Further Information

- `_IsStuck`: `0` if `_Item` is not stuck, `1` otherwise.
- **Success/Failure**: Default return value.

### Full Definitions

`query IsStuck((ITEM)_Item, [out](INTEGER)_Stuck)`

### Example(s)

```
PROC
PROC_BlockUseOfItem(_Player, _EscapingZhentarim_HiddenEntrance)
AND
IsStuck(_EscapingZhentarim_HiddenEntrance, 0)
AND
IsLocked(_EscapingZhentarim_HiddenEntrance, 0)
AND
NOT DB_PLA_HuntCoward_WardRobeState(1)
THEN
DB_PLA_HuntCoward_Wardrobe_PlannedState(1);
DB_CustomUseItemResponse(_Player, _EscapingZhentarim_HiddenEntrance, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsStuck)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsStuck)
- [Source](https://docs.baldursgate3.game/index.php?title=IsStuck)
