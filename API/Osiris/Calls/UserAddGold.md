### Description

Divides the gold amount equally among all the characters of the User of `_Character`.

### Further Information

- If gold amount is negative it removes gold, and it tries to divide the removed quantity equally as well if it can.
- Please note, this call doesn’t take into consideration whether player’s inventories are locked or not.
- It is recommended you use [AddGoldToMagicPockets](AddGoldToMagicPockets.md) instead, which takes locked inventories into account, and isn’t limited to one user.

### Full Definitions

`call UserAddGold((CHARACTER)_Character, (INTEGER)_Count)`

### See Also

- [AddGoldToMagicPockets](AddGoldToMagicPockets.md)
- [PartyAddGold](PartyAddGold.md)
- [AddGold](AddGold.md)
- [UserGetGold](../Queries/UserGetGold.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UserAddGold)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UserAddGold)
- [Source](https://docs.baldursgate3.game/index.php?title=UserAddGold)
