### Description

Truncates/rounds down a real number to an integer.

### Further Information

Be warned: if you are dynamically altering numbers in Osiris and converting between reals and integers, due to float imprecision a small margin might build up and you might end up with a round number one lower than expected. The Osiris log also incorrectly rounds some numbers so it may not be immediately obvious why this is happening.

### Full Definitions

`query RealToInteger((REAL)_R, [out](INTEGER)_I)`

### Example(s)

```
IF
DB_RealAmount((REAL)_RealAmount)
AND
RealToInteger(_RealAmount, _IntAmount)
THEN
DB_IntegerAmount((INTEGER)_IntAmount);
```

### See Also

- [IntegerToReal](IntegerToReal.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RealToInteger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RealToInteger)
- [Source](https://docs.baldursgate3.game/index.php?title=RealToInteger)
