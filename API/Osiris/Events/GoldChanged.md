### Description

Event that fires when the gold amount changes in the `_InventoryHolder`'s inventory, and returns how much it changed by in `_ChangeAmount`.

### Full Definitions

`event GoldChanged((GUIDSTRING)_InventoryHolder, (INTEGER)_ChangeAmount)`

### Example(s)

```
IF
GoldChanged((CHARACTER)_Player, _Value)
AND
DB_Players(_Player)
AND
_Value > 0
AND
DB_Backgrounds_Noble_GoldHoarded(_Id, _Threshold)
AND
GetGoldInMagicPockets(_Player, _Amount)
AND
_Amount >= _Threshold
THEN
PROC_Backgrounds_CompleteGoal(_Player, _Id);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GoldChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GoldChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=GoldChanged)
