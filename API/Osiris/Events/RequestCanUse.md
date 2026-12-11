### Description

Arrives whenever the player tries to **use** an object.

`_RequestID` is an integer identifier of the request. This number increases with every request.

### Further Information

This is primarily used by a script pipeline that allows certain actions to be blocked or intercepted for the purpose of custom reactions.

### Full Definitions

`event RequestCanUse((CHARACTER)_Character, (ITEM)_Item, (INTEGER)_RequestID)`

### Example(s)

```
IF
RequestCanUse(_Char,_Item,_RequestID)
THEN
PROC_BlockUseOfItem(_Char,_Item,_RequestID);
PROC_ProcessUseOfItemWithStatus(_Char,_Item);
PROC_ProcessUseOfItem(_Char,_Item,_RequestID);
```

### See Also

- [RequestCanLockpick](RequestCanLockpick.md)
- [RequestCanLoot](RequestCanLoot.md)
- [RequestCanMove](RequestCanMove.md)
- [RequestCanPickup](RequestCanPickup.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestCanUse)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestCanUse)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestCanUse)
