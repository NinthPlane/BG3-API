### Description

Converts a real number to a string.

### Further Information

It will convert up to 6 decimal digits and will then round to the closest number for the sixth digit, if there are more decimals after it. So 3.14151684 will become “3.141517”.

### Full Definitions

`query RealToString((REAL)_Number, [out](STRING)_Result)`

### Example(s)

```
IF
TextEvent("test")
AND
GetHostCharacter(_Player)
AND
RealToString(3.1415168465745232546458587678754, _String)
THEN
DebugText(_Player, _String); //This will show up as 3.141517
```

### See Also

- [IntegerToString](IntegerToString.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RealToString)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RealToString)
- [Source](https://docs.baldursgate3.game/index.php?title=RealToString)
