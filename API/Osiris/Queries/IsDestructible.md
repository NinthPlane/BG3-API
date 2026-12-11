### Description

Checks if `_Item` is destructible.

### Full Definitions

`query IsDestructible((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
QRY
QRY_Crime_ItemHasHPorIndestructible((ITEM)_Item)
AND
IsDestructible(_Item,0)
THEN
DB_NOOP(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsDestructible)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsDestructible)
- [Source](https://docs.baldursgate3.game/index.php?title=IsDestructible)
