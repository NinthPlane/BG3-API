### Description

Arrives whenever the player tries to start lockpicking.

`_RequestID` is an integer identifier of the request. This number increases with every request.

### Further Information

This is primarily used by a script pipeline that allows certain actions to be blocked or intercepted for the purpose of custom reactions.

### Full Definitions

`event RequestCanLockpick((CHARACTER)_Character, (ITEM)_Item, (INTEGER)_RequestID)`

### Example(s)

```
IF
RequestCanLockpick(_Char,_Item,_RequestID)
THEN
PROC_BlockLockpickItem(_Char,_Item);
PROC_ProcessLockpickItem(_Char,_Item,_RequestID);
```

### See Also

- [RequestCanLoot](RequestCanLoot.md)
- [RequestCanUse](RequestCanUse.md)
- [RequestCanMove](RequestCanMove.md)
- [RequestCanPickup](RequestCanPickup.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestCanLockpick)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestCanLockpick)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestCanLockpick)
