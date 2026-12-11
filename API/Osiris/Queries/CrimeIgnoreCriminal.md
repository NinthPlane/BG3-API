### Description

This query will make a `_Criminal` of `_CrimeID` be ignored by the crime’s investigators.

### Further Information

This is rarely used, but you could make use of this if you wanted to track reactivity on a player by player basis. You can stop the ignore by using the opposite query query CrimeStopIgnoringCriminal .

### Full Definitions

`query CrimeIgnoreCriminal((INTEGER)_Crime, (CHARACTER)_Criminal, [out](INTEGER)_Bool)`

### Example(s)

```
IF
EntityEvent(_Player, "CrimeIgnoreCharacter")
AND
DB_CrimeIDToApplyIgnoreFor(_CrimeID)
AND
CrimeIgnoreCrime(_CrimeID, (CHARACTER)_Player, 1)
THEN
DB_NOOP(1);
```

### See Also

- [CrimeStopIgnoringCriminal](CrimeStopIgnoringCriminal.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeIgnoreCriminal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeIgnoreCriminal)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeIgnoreCriminal)
