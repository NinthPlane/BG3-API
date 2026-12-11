### Description

Checks if an `_Item` is moveable.

`_Bool` will return `1` if it’s locked, `0` if unlocked.

### Full Definitions

`query IsMovable((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
IF
DB_HuntCoward_WardRobeState(0)
AND
DB_EscapingZhentarim_UnderHiddenEntrance(_Item)
AND
Exists(_Item,1)
AND
IsMovable(_Item, 1)
AND
GetPosition(_Cellar_TriggerDown, _X, _Y, _Z)
THEN
ScatterAt(_Item, _X, _Y, _Z);
```

### See Also

- [SetMovable](../Calls/SetMovable.md)
- [IsMoving](IsMoving.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsMovable)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsMovable)
- [Source](https://docs.baldursgate3.game/index.php?title=IsMovable)
