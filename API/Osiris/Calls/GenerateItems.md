### Description

Existing trade treasure in `_Trader`**'**s inventory is removed (see [ClearTradeGeneratedItems](ClearTradeGeneratedItems.md) for details). Then new trade treasure gets generated using the level of `_Player` and potentially based on the game's current difficulty level. These generated items are immediately added to the trader's inventory and are identified.

If a custom trade treasure table is set for the trader, this one is used, otherwise the default one(s) set for the trader character in the sidebar is/are used. If the used trade treasure table(s) is invalid/does not exist, no new items get generated.

### Full Definitions

`call GenerateItems((CHARACTER)_Player, (CHARACTER)_Trader)`

### See Also

- [SetCustomTradeTreasure](SetCustomTradeTreasure.md)
- [ClearTradeGeneratedItems](ClearTradeGeneratedItems.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GenerateItems)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GenerateItems)
- [Source](https://docs.baldursgate3.game/index.php?title=GenerateItems)
