### Description

Emitted when an item is unlocked, either through script or gameplay.

### Full Definitions

`event Unlocked((ITEM)_Item, (CHARACTER)_Character, (ITEM)_Key)`

### Example(s)

```
IF
Unlocked(_EXA_Door, _Char, _)
THEN
PROC_TryStartAD(_AD_OpenedDoor, _Char);
```

### See Also

- [Lock](../Calls/Lock.md)
- [IsLocked](../Queries/IsLocked.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Unlocked)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Unlocked)
- [Source](https://docs.baldursgate3.game/index.php?title=Unlocked)
