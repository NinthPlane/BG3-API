### Description

This query adds the `_Criminal` character to the list of criminals of disturbance `_CrimeID`.

### Further Information

By default, registering a disturbance is only done on a single character. Rather than use this call to add other characters as criminals directly, they would have to perform the disturbance action to be registered as criminals. This query is used when disturbances merge, in order to be able to add the criminals of the old disturbance to the new one.

Otherwise, you would use this call if character need to be added **after** the original disturbance, for reasons you decide on.

### Full Definitions

`query CrimeAddCriminal((INTEGER)_CrimeID, (GUIDSTRING)_Criminal, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_CharacterRegisterCrime_Success((CHARACTER)_Char, "MyDisturbance", _, _, _, _CrimeID)
AND
DB_Players(_Player)
AND
_Char != _Player
AND
CrimeAddCriminal(_CrimeID, _Player, 1)
THEN
DB_NOOP(1);
```

### See Also

- [OnCriminalMergedWithCrime](../Events/OnCriminalMergedWithCrime.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeAddCriminal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeAddCriminal)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeAddCriminal)
