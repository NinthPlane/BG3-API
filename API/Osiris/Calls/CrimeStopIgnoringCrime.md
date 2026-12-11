### Description

This call is used to make `_Character` stop ignoring the disturbance with `_CrimeID`.

### Further Information

The only reason to use this call is if you have previously set an ignore using [CrimeIgnoreCrime](CrimeIgnoreCrime.md). Since the ignore is done on a `_CrimeID` basis, this means that this is useful **only in continuous disturbances**. Making a character stop ignoring a disturbance that has ended will serve no purpose.

### Full Definitions

`call CrimeStopIgnoringCrime((INTEGER)_CrimeID, (GUIDSTRING)_NPC)`

### Example(s)

```
IF
EntityEvent(_Character, "StopIgnoringCrimes")
AND
DB_TemporarilyIgnoredCrime(_CrimeID)
THEN
CrimeStopIgnoringCrime(_CrimeID, _Character);
```

### See Also

- [CrimeIgnoreCrime](CrimeIgnoreCrime.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeStopIgnoringCrime)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeStopIgnoringCrime)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeStopIgnoringCrime)
