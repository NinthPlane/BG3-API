### Description

Query that returns the `_Amount` of gold possessed by `_InventoryHolder`. The holder can be anything with an inventory, including an item.

### Full Definitions

`query GetGold((GUIDSTRING)_InventoryHolder, [out](INTEGER)_Amount)`

### Example(s)

```
IF
FlagSet((FLAG)_Event_GiveAllGold, _Player, _)
AND
GetGold(_Merchant, _GoldAmount)
AND
_GoldAmount > 0
AND
IntegerProduct(-1, _GoldAmount, _AntiGoldAmount)
THEN
AddGold(_Merchant, _AntiGoldAmount);
AddGold(_Player, _GoldAmount);
```

### See Also

- [PartyGetGold](PartyGetGold.md)
- [GetGoldInMagicPockets](GetGoldInMagicPockets.md)
- [UserGetGold](UserGetGold.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetGold)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetGold)
- [Source](https://docs.baldursgate3.game/index.php?title=GetGold)
