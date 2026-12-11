### Description

Sets the stack `_Amount` on `_Item`.

### Full Definitions

`call SetStackAmount((ITEM)_Item, (INTEGER)_Amount)`

### Example(s)

```
IF
DestroyedBy((ITEM)_TadpoleTransport_Nursery, _,_,_)
AND
DB_TadpoleTransport_TadpoleItem(_Item, _Amount)
AND
CreateAtObject((ITEMROOT)_TadpolePowerJar_Broken, _Item, 0, 0, "", 1, _NewItem)
THEN
SetStackAmount((ITEM)_NewItem, _Amount);
Die(_Item, DEATHTYPE.Explode, NULL_00000000-0000-0000-0000-000000000000, 0, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetStackAmount)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetStackAmount)
- [Source](https://docs.baldursgate3.game/index.php?title=SetStackAmount)
