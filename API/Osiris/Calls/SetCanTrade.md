### Description

Enables player-initiated trades during dialogues with `_Trader` if `_Bool` is **1**, otherwise disables them.

### Further Information

Changing this setting for a character while it is already in a dialogue is supported and will adapt its trade setting on-the-fly.

### Full Definitions

`call SetCanTrade((CHARACTER)_Trader, (INTEGER)_Bool)`

### Example(s)

```
IF
DB_HAG_HagDoubles(_Double, _)
THEN
SetCanTrade(_Double, 0);
```

### See Also

- [TradeEnds](../Events/TradeEnds.md)
- [CanTrade](../Queries/CanTrade.md)
- [RequestTrade](../Events/RequestTrade.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetCanTrade)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetCanTrade)
- [Source](https://docs.baldursgate3.game/index.php?title=SetCanTrade)
