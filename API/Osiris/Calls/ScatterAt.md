### Description

Makes `_Item` move from the position (`_X`, `_Y`, `_Z`) in an arc to a random location around the source position. This location is picked by first selecting a position within a 10 metre square around the position, and then looking for a valid (green) AI-grid position at most 5 metres from this spot.

### Further Information

- If no valid (green) AI-grid position can be found with the above constraints, this call will not do anything nor result in any events.
- If (`_X`, `_Y`, `_Z`) is different from the item's current position, it will first be (internally) teleported there and resulting [ItemLeftTrigger](../Events/ItemLeftTrigger.md) and [ItemEnteredTrigger](../Events/ItemEnteredTrigger.md) events will be thrown as appropriate (no [Moved](../Events/Moved.md) event though).
- The scatter operation itself is a regular move task, similar to [ItemMoveToPosition](ItemMoveToPosition.md) with **\_DoHits** = 1, except that the item will move in an arc rather than in a straight line. The remarks for that call therefore also apply to this one. In particular, if the item's movement is blocked in the randomly chosen direction, it may not move at all. You will still get an event Moved event in this case, as an item move operation was started and completed.
- Due to implementation issues, scattering an item right after creating it will never change its position (it will still throw an [Moved](../Events/Moved.md) event). A workaround is to scatter it again after receiving the [Moved](../Events/Moved.md) event from the first scatter operation.

### Full Definitions

`call ScatterAt((ITEM)_Item, (REAL)_X, (REAL)_Y, (REAL)_Z, (REAL)_MaxDistance)`

`call ScatterAt((ITEM)_Item, (REAL)_X, (REAL)_Y, (REAL)_Z)`

### Example(s)

```
IF
FlagSet((FLAG)_Knows_ThrewCopper, _, _)
AND
GetPosition(_ThrowCoinHelper, _X, _Y, _Z)
AND
CreateAt(_LOOT_Gold, _X, _Y, _Z, 0, 0, "", _ThrownCoin)
THEN
ScatterAt((ITEM)_ThrownCoin, _X, _Y, _Z);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ScatterAt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ScatterAt)
- [Source](https://docs.baldursgate3.game/index.php?title=ScatterAt)
