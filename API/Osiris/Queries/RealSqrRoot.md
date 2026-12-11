### Description

Returns the (real) square root of a real number.

### Full Definitions

`query RealSqrRoot((REAL)_A, [out](REAL)_SqrRoot)`

### Example(s)

```
IF
DB_RealAmount((REAL)_Amount)
AND
RealSqrRoot(_Amount,_SqrAmount)
THEN
DB_RealSqrAmount((REAL)_SqrAmount);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RealSqrRoot)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RealSqrRoot)
- [Source](https://docs.baldursgate3.game/index.php?title=RealSqrRoot)
