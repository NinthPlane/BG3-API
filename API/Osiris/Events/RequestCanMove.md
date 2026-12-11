### Description

Arrives whenever the player tries to **move** an item (like a crate).

`_RequestID` is an integer identifier of the request. This number increases with every request.

### Further Information

Has no relation to character movement.

This is primarily used by a script pipeline that allows certain actions to be blocked or intercepted for the purpose of custom reactions.

### Full Definitions

`event RequestCanMove((CHARACTER)_Character, (ITEM)_Item, (INTEGER)_RequestID)`

### Example(s)

```
IF
RequestCanMove(_Char,_Item,_RequestID)
THEN
PROC_BlockMoveOfItem(_Char,_Item,_RequestID);
PROC_ProcessMoveOfItem(_Char,_Item,_RequestID);
```

### See Also

- [RequestCanLockpick](RequestCanLockpick.md)
- [RequestCanLoot](RequestCanLoot.md)
- [RequestCanUse](RequestCanUse.md)
- [RequestCanPickup](RequestCanPickup.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestCanMove)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestCanMove)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestCanMove)
