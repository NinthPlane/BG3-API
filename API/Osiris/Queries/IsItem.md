### Description

Returns whether or not `_Object` is an item.

### Full Definitions

`query IsItem((GUIDSTRING)_Object, [out](INTEGER)_Bool)`

### Example(s)

```
IF
EntityEvent(_Item, "OmeluumInventory")
AND
IsItem(_Item, 1)
THEN
ToInventory(_Item, (ITEM)_OmeluumConfiscatedItemsBag, 1, 0, 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsItem)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsItem)
- [Source](https://docs.baldursgate3.game/index.php?title=IsItem)
