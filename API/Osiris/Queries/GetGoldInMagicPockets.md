### Description

A query that returns how much gold a `_Character` has access to in magic pockets, including the camp chest(s). Will exclude locked inventories.

### Full Definitions

`query GetGoldInMagicPockets((GUIDSTRING)_Source, [out](INTEGER)_Amount)`

### Example(s)

```
IF
GoldChanged((CHARACTER)_Player, _Value)
AND
DB_Players(_Player)
AND
_Value > 0
AND
DB_GLO_Backgrounds_Noble_GoldHoarded(_Id, _Threshold)
AND
GetGoldInMagicPockets(_Player, _Amount)
AND
_Amount >= _Threshold
THEN
PROC_GLO_Backgrounds_CompleteGoal(_Player, _Id);
```

### See Also

- [PartyGetGold](PartyGetGold.md)
- [UserGetGold](UserGetGold.md)
- [GetGold](GetGold.md)
- [AddGoldToMagicPockets](../Calls/AddGoldToMagicPockets.md)
- [RemoveGoldFromMagicPockets](../Calls/RemoveGoldFromMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetGoldInMagicPockets)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetGoldInMagicPockets)
- [Source](https://docs.baldursgate3.game/index.php?title=GetGoldInMagicPockets)
