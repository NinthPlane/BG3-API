### Description

Query that returns the full gold amount of the whole party of `_Character`.

### Further Information

- Please note, this call doesn’t take into consideration whether player’s inventories are locked or not, so it will report on money stored in a locked inventory.
- It is recommended you use query GetGoldInMagicPockets instead, which will exclude locked inventories. This is important if you are checking available gold for paying someone for example.

### Full Definitions

`query PartyGetGold((CHARACTER)_Character, [out](INTEGER)_Gold)`

### Example(s)

```
PROC
PROC_CheckPartyWealth((CHARACTER)_Player)
AND
PartyGetGold(_Player,_Gold)
AND
_Gold > 1000
THEN
DB_State_PartyWealthyEnough(1);
```

### See Also

- [GetGold](GetGold.md)
- [GetGoldInMagicPockets](GetGoldInMagicPockets.md)
- [UserGetGold](UserGetGold.md)
- [PartyAddGold](../Calls/PartyAddGold.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PartyGetGold)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PartyGetGold)
- [Source](https://docs.baldursgate3.game/index.php?title=PartyGetGold)
