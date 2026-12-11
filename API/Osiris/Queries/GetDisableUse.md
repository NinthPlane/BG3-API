### Description

This query checks if an item’s use was disabled by `SetDisableUse`. This only checks if the use actions are blocked, and the item may otherwise be interactable (attackable, movable, throwable, etc).

### Full Definitions

`query GetDisableUse((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_ReactivateSwitches()
AND
DB_Switches(_Switch)
AND
GetDisableUse(_Switch, 1)
THEN
SetDisableUse(_Switch, 0);
```

### See Also

- [GetCanInteract](GetCanInteract.md)
- [SetDisableUse](../Calls/SetDisableUse.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetDisableUse)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetDisableUse)
- [Source](https://docs.baldursgate3.game/index.php?title=GetDisableUse)
