### Description

This call makes a given `_Character` able to react to a given disturbance `_Crime`.

### Further Information

Characters react to all disturbances by default. The only reason to use this call is if you’ve previously disabled a disturbance with the use of [CharacterDisableCrime](CharacterDisableCrime.md) or [CharacterDisableAllCrimes](CharacterDisableAllCrimes.md).

### Full Definitions

`call CharacterEnableCrime((CHARACTER)_Character, (STRING)_Crime)`

### Example(s)

```
IF
EntityEvent(_Character, "ReenableMySpecialCrime")
THEN
CharacterEnableCrime((CHARACTER)_Character, "MySpecialCrime");
```

### See Also

- [BlockNewCrimeReactions](BlockNewCrimeReactions.md)
- [CharacterEnableAllCrimes](CharacterEnableAllCrimes.md)
- [CharacterDisableCrime](CharacterDisableCrime.md)
- [CharacterDisableAllCrimes](CharacterDisableAllCrimes.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterEnableCrime)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterEnableCrime)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterEnableCrime)
