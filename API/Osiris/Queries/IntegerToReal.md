### Description

Converts an integer type number to a real number e.g. 4 to 4.00

### Full Definitions

`query IntegerToReal((INTEGER)_I, [out](REAL)_R)`

### Example(s)

```
IF
DB_IntegerAmount((INTEGER)_IntAmount)
AND
IntegerToReal(_IntAmount, _RealAmount)
THEN
DB_RealAmount((REAL)_RealAmount);
```

### See Also

- [RealToInteger](RealToInteger.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IntegerToReal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IntegerToReal)
- [Source](https://docs.baldursgate3.game/index.php?title=IntegerToReal)
