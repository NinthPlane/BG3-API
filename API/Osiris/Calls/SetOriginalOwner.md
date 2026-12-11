### Description

Changes the original owner of `_Item`. This is the 'legitimate' owner of an object, and if the owner does not match this value, it is considered stolen.

### Further Information

An item is considered stolen if its owner does not match its original owner.

If an item is not yet stolen (i.e. its owner and original owner are identical) and that original owner dies, the owner and original Owner are both cleared.

### Full Definitions

`call SetOriginalOwner((ITEM)_Item, (CHARACTER)_NewOwner)`

### Example(s)

```
IF
AddedTo(_Item, _BackPack, _)
AND
DB_CompanionLeavingBackPack((CHARACTER)_Companion,(CHARACTER)_Player, _BackPack)
AND
// Only items have an (original) owner
QRY_IsExistingItem(_Item, 1)
AND
GetOriginalOwner((ITEM)_Item, _Companion)
THEN
SetOriginalOwner(_Item, _Player);
```

### See Also

- [SetOwner](SetOwner.md)
- [GetOriginalOwner](../Queries/GetOriginalOwner.md)
- [GetOwner](../Queries/GetOwner.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetOriginalOwner)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetOriginalOwner)
- [Source](https://docs.baldursgate3.game/index.php?title=SetOriginalOwner)
