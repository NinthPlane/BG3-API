### Description

Returns whether `_Item` is in an inventory. This includes both character and container inventories.

### Full Definitions

`query IsInInventory((GUIDSTRING)_Object, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_GLO_Sussur_Wither((ITEM)_Item)
AND
IsInInventory(_Item,1)
THEN
Transform(_Item,_WitheredSussurPetals,_POLYMORPH);
RemoveStatus(_Item,"ANCIENTSUSSURTREEANTIMAGIC");
```

### See Also

- [IsInInventoryOf](IsInInventoryOf.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsInInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsInInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=IsInInventory)
