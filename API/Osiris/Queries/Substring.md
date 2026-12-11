### Description

Returns a substring `_Result` of the specified string `_String` starting at index `_Start` with length `_Count`.

### Further Information

- The first character counts as index **1**, NOT 0.
- Using -1 as `_Count` will NOT work and return an empty string.

### Full Definitions

`query Substring((STRING)_String, (INTEGER)_Start, (INTEGER)_Count, [out](STRING)_Result)`

### Example(s)

INIT

```
DB_TechnicalName("S_UND_UnfortunateGnome");
```

KB

```
IF
DB_TechnicalName((STRING)_TechnicalName)
AND
Substring(_TechnicalName,3,3,_RegionPrefix)
THEN
DB_RegionPrefix((STRING)_RegionPrefix); //will be "UND"
```

### See Also

- [IsSubstring](IsSubstring.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Substring)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Substring)
- [Source](https://docs.baldursgate3.game/index.php?title=Substring)
