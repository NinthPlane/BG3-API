### Description

Converts an integer to a string.

### Full Definitions

`query IntegerToString((INTEGER)_Integer, [out](STRING)_Result)`

### Example(s)

INIT

```
DB_DummyNumber(8);
```

KB

```
IF
DB_DummyNumber((INTEGER)_Number)
AND
IntegerToString(_Number,_NumberString)
AND
Concatenate("DummyNumber_Identifier_",_NumberString)
THEN
DB_DummyNumberIdentifier((STRING)_NumberString); //will be "DummyCounter_Identifier_8"
```

### See Also

- [RealToString](RealToString.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IntegerToString)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IntegerToString)
- [Source](https://docs.baldursgate3.game/index.php?title=IntegerToString)
