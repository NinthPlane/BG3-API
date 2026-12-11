### Description

Returns the greater of two real values `_A` and `_B` as `_Maximum`.

### Full Definitions

`query RealMax((REAL)_A, (REAL)_B, [out](REAL)_Maximum)`

### Example(s)

```
QRY
QRY_END_MorphicPool_GetTimeDifference((CHARACTER)_Player)
AND
GetDistanceTo(_Player, _RapidMindMeldDistancePoint, _PlayerDistance)
AND
DB_END_MorphicPool_RapidMindMeldMaxDistance(_MaxDistance)
AND
RealDivide(_PlayerDistance, _MaxDistance, _NormalizedDistance)
AND
DB_END_MorphicPool_ActiveRapidMindMeldStartTime(_MaxTime)
AND
IntegerToReal(_MaxTime, _RealMaxTime)
AND
RealProduct(_NormalizedDistance, _RealMaxTime, _RealAdjustedTime)
AND
RealToInteger(_RealAdjustedTime, _AdjustedTime)
THEN
PROC_END_MorphicPool_SetAdjustedTime(_AdjustedTime);
```

### See Also

- [RealMin](RealMin.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RealMax)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RealMax)
- [Source](https://docs.baldursgate3.game/index.php?title=RealMax)
