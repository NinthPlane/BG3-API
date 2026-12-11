### Description

This query makes investigators consider `_Criminal` for a given `_CrimeID`.

### Further Information

This assumes that you’ve used [CrimeIgnoreCriminal](CrimeIgnoreCriminal.md) to previously make investigators ignore the `_Criminal` in question.

### Full Definitions

`query CrimeStopIgnoringCriminal((INTEGER)_Crime, (CHARACTER)_Criminal, [out](INTEGER)_Bool)`

### Example(s)

```
IF
EntityEvent(_Player, "CrimeStopIgnoringCharacter")
AND
DB_CrimeIDToApplyIgnoreFor(_CrimeID)
AND
CrimeStopIgnoringCrime(_CrimeID, (CHARACTER)_Player, 1)
THEN
DB_NOOP(1);
```

### See Also

- [CrimeIgnoreCriminal](CrimeIgnoreCriminal.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeStopIgnoringCriminal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeStopIgnoringCriminal)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeStopIgnoringCriminal)
