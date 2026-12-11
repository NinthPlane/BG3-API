### Description

Thrown after a player closes the trade UI.

### Full Definitions

`event TradeEnds((CHARACTER)_Character, (CHARACTER)_Trader)`

### Example(s)

```
IF
TradeEnds((CHARACTER)_Player, (CHARACTER)_PickpocketTrader)
AND
DB_DialogNPCs(_Id, _PickpocketTrader, _)
AND
DB_DialogPlayers(_Id, _Player, 1)
AND
DB_DialogName(_Thieflings_Pickpocket_Dialog,_Id)
AND
QRY_DEN_Thieflings_CanPickpocket()
THEN
SetCanTrade(_PickpocketTrader, 0);
```

- [HappyWithDeal](HappyWithDeal.md)
- [RequestTrade](RequestTrade.md)
- [CanTrade](../Queries/CanTrade.md)
- [SetCanTrade](../Calls/SetCanTrade.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TradeEnds)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TradeEnds)
- [Source](https://docs.baldursgate3.game/index.php?title=TradeEnds)
