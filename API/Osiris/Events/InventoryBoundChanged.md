### Description

Thrown whenever an `_Item` changes whether it is bound to an inventory.

- `_IsBoundToInventory` having a value of **0** means the `_Item` is no longer bound.
- `_IsBoundToInventory` having a value of **1** means the `_Item` is now bound.

### Full Definitions

`event InventoryBoundChanged((ITEM)_Item, (INTEGER)_IsBoundToInventory)`

### Example(s)

```
IF
InventoryBoundChanged(_Item, 1)
AND
GetOwner(_Item, _Character)
THEN
PlayEffect(_Character, _ItemBoundVFX);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+InventoryBoundChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=InventoryBoundChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=InventoryBoundChanged)
