### Description

Query that returns the value of `_Item` from data.

### Full Definitions

`query ItemGetGoldValue((ITEM)_Item, [out](INTEGER)_Value)`

### Example(s)

```
PROC
PROC_OnItemDonated((CHARACTER)_Player, (ITEM)_Item)
AND
NOT DB_GLO_Backgrounds_Blocked("Soldier_DonationsGiven")
AND
ItemGetGoldValue(_Item, _Value)
AND
_Value > 0
THEN
PROC_GLO_Backgrounds_CompleteGoal(_Player, "Soldier_DonationsGiven");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemGetGoldValue)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemGetGoldValue)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemGetGoldValue)
