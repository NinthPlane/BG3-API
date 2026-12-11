### Description

Returns the `_ExactItemAmount` stacked in `_Item`.

Parameters:

- `_Item`: The item stack that is being queried.
- `_ExactItemAmount`: Returns the amount of items currently stacked into the item.
- `_TotalAmount`: Returns the total amount that can be stacked into the item.

### Full Definitions

`query GetStackAmount((ITEM)_Item, [out](INTEGER)_ExactItemAmount, [out](INTEGER)_TotalAmount)`

### Example(s)

```
IF
ItemEnteredTrigger(_Item, _LakeEncounter_ItemTrigger, _)
AND
Exists(_Item,1)
AND
GetOwner(_Item, _Owner)
AND
DB_Players(_Owner)
AND
GetStackAmount(_Item, _Amount, _)
THEN
DB_EbonLake_StoredItems((ITEM)_Item, (INTEGER)_Amount, (CHARACTER)_Owner);
```

### See Also

- [GetMaxStackAmount](GetMaxStackAmount.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetStackAmount)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetStackAmount)
- [Source](https://docs.baldursgate3.game/index.php?title=GetStackAmount)
