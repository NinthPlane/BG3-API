### Description

Returns whether players can initiate trading with the NPC `_Trader` during dialogues.

### Further Information

- **Success/Failure**: Fails if `_Trader` does not exist.
- `_Bool`: **1** or **0** depending on whether players currently can or cannot initiate trades with `_Trader`.

### Full Definitions

`query CanTrade((CHARACTER)_Trader, [out](INTEGER)_Bool)`

### Example(s)

```
IF
DialogStarted((DIALOGRESOURCE)_DEN_Thieflings_Pickpocket, _)
AND
DB_GlobalFlag(_DEN_Hideout_State_ResolvedThieflings)
AND
CanTrade(_DEN_PickpocketTrader, 0)
THEN
SetCanTrade(_DEN_PickpocketTrader, 1);
```

### See Also

- [TradeEnds](../Events/TradeEnds.md)
- [RequestTrade](../Events/RequestTrade.md)
- [SetCanTrade](../Calls/SetCanTrade.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanTrade)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanTrade)
- [Source](https://docs.baldursgate3.game/index.php?title=CanTrade)
