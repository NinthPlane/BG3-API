### Description

Move an item to a specific world position.

### Further Information

This simulates the action of the player dragging an item from one location to another.

### Full Definitions

`call ItemDragToPosition((ITEM)_Item, (REAL)_X, (REAL)_Y, (REAL)_Z)`

### Example(s)

```
PROC
PROC_RavernBrawl_ThrowChairAt((CHARACTER)_Char)
AND
GetPosition(_Char, _X, _Y, _Z)
THEN
ItemDragToPosition((ITEM)_TavernChair, _X, _Y, _Z);
```

### See Also

- [ItemDragTo](ItemDragTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemDragToPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemDragToPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemDragToPosition)
