### Description

Returns whether `_Item` is a story item.

### Full Definitions

`query IsStoryItem((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
IF
EntityEvent(_Item, "InventoryCheck")
AND
IsItem(_Item, 1)
AND
IsStoryItem((ITEM)_Item, 1)
AND
DB_ORI_DarkUrge((CHARACTER)_DarkUrge)
THEN
ToInventory(_Item, _DarkUrge, -1, 1, 1);
```

### See Also

- [SetStoryItem](../Calls/SetStoryItem.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsStoryItem)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsStoryItem)
- [Source](https://docs.baldursgate3.game/index.php?title=IsStoryItem)
