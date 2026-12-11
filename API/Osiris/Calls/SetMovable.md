### Description

Sets the `_Item` to become Movable.

- When `_Bool`is set to `1` the `_Item` is Movable.
- When `_Bool`is set to `0` the `_Item` is not Movable.

### Further Information

The Movable trait of an `_Item` can also be set in the sidebar under the Item tab.

### Full Definitions

`call SetMovable((ITEM)_Item, (INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_GlobalFlagReactionAfterDialog(_State_KnifeTaken, _, _ID)
AND
DB_DialogPlayers(_ID, _Player, 1)
THEN
ClearTag((ITEM)_KnifeInMeat,_ITEMINTERACTION_UNLOCKED);
SetCanPickUp(_KnifeInMeat, 1);
SetMovable(_KnifeInMeat, 1);
DB_KnifeInMeat_ToInventoryTimer(_Player);
RealtimeObjectTimerLaunch(_Player,"KnifeInMeat_ToInventory",1000);
```

### See Also

- [IsMoving](../Queries/IsMoving.md)
- [IsMovable](../Queries/IsMovable.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetMovable)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetMovable)
- [Source](https://docs.baldursgate3.game/index.php?title=SetMovable)
