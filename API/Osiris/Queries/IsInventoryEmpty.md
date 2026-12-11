### Description

Returns whether or not the `_InventoryHolder`’s inventory is empty.

**Return Values:**

- `_Bool:`
  - 0: inventory **is not** empty; i.e. has objects in it.
  - 1: inventory **is** empty.

### Full Definitions

`query IsInventoryEmpty((GUIDSTRING)_InventoryHolder, [out](INTEGER)_Bool)`

### Example(s)

```
IF
UseFinished(_Player, _Chest, 1)
AND
DB_Players(_Player)
AND
IsInventoryEmpty(_Chest, 1)
THEN
//Do something with the empty chest
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsInventoryEmpty)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsInventoryEmpty)
- [Source](https://docs.baldursgate3.game/index.php?title=IsInventoryEmpty)
