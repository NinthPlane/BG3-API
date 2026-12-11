### Description

Divides the gold amount equally among the party members of `_Character`.

### Further Information

- If gold amount is negative it removes gold, and it tries to divide the removed quantity equally as well if it can.
- Please note, this call doesn’t take into consideration whether player’s inventories are locked or not.
- It is recommended you use [AddGoldToMagicPockets](AddGoldToMagicPockets.md) instead, which takes locked inventories into account.

### Full Definitions

`call PartyAddGold((CHARACTER)_Character, (INTEGER)_Count)`

### Example(s)

```
IF
TextEvent("ShareGold")
AND
GetHostCharacter(_Player)
THEN
PartyAddGold(_Player, 1000);
```

### See Also

- [UserAddGold](UserAddGold.md)
- [AddGoldToMagicPockets](AddGoldToMagicPockets.md)
- [AddGold](AddGold.md)
- [PartyGetGold](../Queries/PartyGetGold.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PartyAddGold)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PartyAddGold)
- [Source](https://docs.baldursgate3.game/index.php?title=PartyAddGold)
