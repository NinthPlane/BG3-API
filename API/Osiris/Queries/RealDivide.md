### Description

Returns the `_Quotient` of division of `_A` by `_B`.

### Full Definitions

`query RealDivide((REAL)_A, (REAL)_B, [out](REAL)_Quotient)`

### Example(s)

```
PROC
PROC_LOW_SharGrotto_MoveAltar((INTEGER)_Value)
AND
IntegerToReal(_Value, _RealValue)
AND
RealDivide(_RealValue, 1000.0, _Percentage)
AND
RealProduct(0.300, _Percentage, _MoveHeight)
AND
DB_LOW_SharGrotto_LossAltarPos(_Altar, _X, _Y, _Z)
AND
RealSubtract(_Y, _MoveHeight, _NewY)
THEN
ItemMoveToPosition(_Altar, _X, _NewY, _Z, 1.0, 1.0, "MoveAltar", 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RealDivide)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RealDivide)
- [Source](https://docs.baldursgate3.game/index.php?title=RealDivide)
