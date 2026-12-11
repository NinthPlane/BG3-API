### Description

A query that returns the amount of supplies a particular item is worth for Long Rest purposes.

Parameters:

- `_Item` the item to be checked.
- `_Value` the supply value of the item

### Full Definitions

`query ItemGetSupplyValue((ITEM)_Item, [out](INTEGER)_Value)`

### Example(s)

```
PROC
PROC_OnItemDonated((CHARACTER)_Player, (ITEM)_Item)
AND
NOT DB_GLO_Background_Acolyte_Donator(_Player)
AND
NOT DB_GLO_Backgrounds_Blocked("Acolyte_LongRestDonation")
AND
ItemGetSupplyValue(_Item, _Value)
AND
_Value > 0
THEN
DB_GLO_Background_Acolyte_Donator(_Player)
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemGetSupplyValue)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemGetSupplyValue)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemGetSupplyValue)
