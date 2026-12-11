### Description

This system query generates a new `_CrimeID` to be used when registering a disturbance.

`_CrimeID` is an unique integer and every new call of `CrimeGetNewID` will use the next available integer.

### Full Definitions

`query CrimeGetNewID([out](INTEGER)_CrimeID)`

### Example(s)

```
IF
EnteredTrigger((CHARACTER)_Player, _ForbiddenTrigger)
AND
DB_ForbiddenTriggers(_ForbiddenTrigger)
AND
CrimeGetNewID(_CrimeID)
THEN
DB_ForbiddenPlayer(_CrimeID, _Player);
PROC_CharacterRegisterCrime(_Player, "MyForbiddenCrime", _ForbiddenTrigger, NULL_00000000-0000-0000-0000-000000000000, _CrimeID);
```

### See Also

- [CharacterRegisterCrime](CharacterRegisterCrime.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeGetNewID)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeGetNewID)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeGetNewID)
