### Description

Adjusts all prices in the game by some modifier.

Parameters:

- `_Modifier`: The global factor

### Full Definitions

`call SetGlobalPriceModifier((REAL)_Modifier)`

### Example(s)

```
IF
LevelGameplayStarted(_Level, _)
AND
DB_Level_PriceAdjustment(_Level, _Modifier)
THEN
SetGlobalPriceModifier(_Modifier);
```

### See Also

- [GetGlobalPriceModifier](../Queries/GetGlobalPriceModifier.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetGlobalPriceModifier)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetGlobalPriceModifier)
- [Source](https://docs.baldursgate3.game/index.php?title=SetGlobalPriceModifier)
