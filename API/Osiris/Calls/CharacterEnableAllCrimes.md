### Description

This call enables **all disturbances** for a given `_Character`.

### Further Information

Characters react to all disturbances by default. The only reason to use this call is if you’ve previously disabled a disturbance with the use of [CharacterDisableCrime](CharacterDisableCrime.md) or [CharacterDisableAllCrimes](CharacterDisableAllCrimes.md).

### Full Definitions

`call CharacterEnableAllCrimes((CHARACTER)_Character)`

### Example(s)

```
IF
StatusRemoved(_Character, "CANNOTREACTTOCRIMESSTATUS", _, _)
THEN
CharacterEnableAllCrimes((CHARACTER)_Character);
```

### See Also

- [BlockNewCrimeReactions](BlockNewCrimeReactions.md)
- [CharacterEnableCrime](CharacterEnableCrime.md)
- [CharacterDisableCrime](CharacterDisableCrime.md)
- [CharacterDisableAllCrimes](CharacterDisableAllCrimes.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterEnableAllCrimes)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterEnableAllCrimes)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterEnableAllCrimes)
