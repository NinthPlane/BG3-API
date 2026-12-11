### Description

Checks if an item is locked by returning an integer. `1` if it’s locked, `0` if unlocked.

### Full Definitions

`query IsLocked((ITEM)_Item, [out](INTEGER)_Locked)`

### Example(s)

```
PROC
PROC_TryLockDoor()
AND
IsLocked(_EXA_Door, 0) //Only continues if it returns 0
THEN
Lock(_EXA_Door, "EXA_Door_Key");
```

### See Also

- [Lock](../Calls/Lock.md)
- [Unlocked](../Events/Unlocked.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsLocked)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsLocked)
- [Source](https://docs.baldursgate3.game/index.php?title=IsLocked)
