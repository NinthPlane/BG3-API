### Description

Returns the sum of real values `_A` and `_B` as `_Sum`.

### Full Definitions

`query RealSum((REAL)_A, (REAL)_B, [out](REAL)_Sum)`

### Example(s)

```
QRY
QRY_UND_KuoToaGod_UpdateStatusDuration((REAL)_Duration)
AND
HasActiveStatus(_KuoToaGod, "BLOODLUST_REDCAP", 1)
AND
GetStatusTurns(_KuoToaGod, "BLOODLUST_REDCAP", _Turns)
AND
IntegerProduct(_Turns, 6, _TurnInSeconds)
AND
IntegerToReal(_TurnInSeconds, _TurnReal)
AND
RealSum(_TurnReal, _Duration, _NewTotalDuaration)
THEN
ApplyStatus(_KuoToaGod, "BLOODLUST_REDCAP", _NewTotalDuaration, 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RealSum)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RealSum)
- [Source](https://docs.baldursgate3.game/index.php?title=RealSum)
