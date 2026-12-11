### Description

Returns the difference between `_A` and `_B` as `_Result`, as `_A` - `_B`

### Full Definitions

`query RealSubtract((REAL)_A, (REAL)_B, [out](REAL)_Result)`

### Example(s)

```
IF
FlagSet((FLAG)_Event_HardOption, _TorturedAdventurer, _)
AND
GetHitpointsPercentage(_TorturedAdventurer, _Percent)
AND
RealSubtract(_Percent, 25.0, _NewPercent)
THEN
PROC_SetHitpointsPercentage_BlockSelfHealing(_TorturedAdventurer, _NewPercent);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RealSubtract)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RealSubtract)
- [Source](https://docs.baldursgate3.game/index.php?title=RealSubtract)
