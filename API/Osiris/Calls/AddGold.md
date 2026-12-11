### Description

Call that adds an `_Amount` of gold to `_InventoryHolder`’s inventory. If negative `_Amount`, it removes gold.

### Full Definitions

`call AddGold((GUIDSTRING)_InventoryHolder, (INTEGER)_Amount)`

### Example(s)

```
PROC
PROC_TryStealFromPlayer((CHARACTER)_Thief,(INTEGER)_Id)
AND
DB_DialogPlayers(_Id, _Player, 1)
AND
GetGold((CHARACTER)_Player, _Gold)
AND
_Gold > 35
THEN
AddGold(_Player, -35);
AddGold(_Thief, 35);
PROC_ProcessStolenItem(_Thief);
```

### See Also

- [AddGoldToMagicPockets](AddGoldToMagicPockets.md)
- [PartyAddGold](PartyAddGold.md)
- [UserAddGold](UserAddGold.md)
- [GetGold](../Queries/GetGold.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddGold)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddGold)
- [Source](https://docs.baldursgate3.game/index.php?title=AddGold)
