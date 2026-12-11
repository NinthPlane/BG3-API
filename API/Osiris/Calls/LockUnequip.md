### Description

Locks the unequip option on the slot that the item passed is equipped to.

### Full Definitions

`call LockUnequip((ITEM)_Item, (INTEGER)_Lock)`

### Example(s)

```
PROC
PROC_LockCollar()
AND
IsEquipped(_SourceCollar, 1)
THEN
LockUnequip(_SourceCollar, 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LockUnequip)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LockUnequip)
- [Source](https://docs.baldursgate3.game/index.php?title=LockUnequip)
