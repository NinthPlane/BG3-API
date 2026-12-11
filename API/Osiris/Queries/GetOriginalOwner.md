### Description

Returns the original owner of the `_Item` as `_Character`. This can be changed through [SetOriginalOwner](../Calls/SetOriginalOwner.md).

### Further Information

An item is considered stolen if its owner does not match its original owner.

If an item is not yet stolen (i.e. its owner and original owner are identical) and that original owner dies, the owner & original owner are both cleared.

### Full Definitions

`query GetOriginalOwner((ITEM)_Item, [out](CHARACTER)_Character)`

### Example(s)

```
IF
AddedTo(_Item, _BackPack, _)
AND
DB_CompanionLeavingBackPack((CHARACTER)_Companion, (CHARACTER)_Player, _BackPack)
AND
// Only items have an (original) owner
QRY_IsExistingItem(_Item, 1)
AND
GetOriginalOwner((ITEM)_Item, _Companion)
THEN
SetOriginalOwner(_Item, _Player);
```

### See Also

- [GetOwner](GetOwner.md)
- [SetOwner](../Calls/SetOwner.md)
- [SetOriginalOwner](../Calls/SetOriginalOwner.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetOriginalOwner)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetOriginalOwner)
- [Source](https://docs.baldursgate3.game/index.php?title=GetOriginalOwner)
