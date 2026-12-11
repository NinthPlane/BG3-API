### Description

Returns whether `_Item` is opened.

### Further Information

This query works both for doors and for items with an open/close use action. For items that cannot open/close, the query can either fail or return **0**.

### Full Definitions

`query IsOpened((ITEM)_Item, [out](INTEGER)_Opened)`

### Example(s)

```
IF
FlagSet(_Armoury_Event_DoorOpens, _, _)
AND
IsDestroyed(_ArmouryDoor, 0)
AND
IsOpened(_ArmouryDoor, 0)
THEN
PROC_ItemUnlockAndOpen(_ArmouryDoor);
```

### See Also

- [IsClosed](IsClosed.md)
- [IsOpening](IsOpening.md)
- [IsClosing](IsClosing.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsOpened)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsOpened)
- [Source](https://docs.baldursgate3.game/index.php?title=IsOpened)
