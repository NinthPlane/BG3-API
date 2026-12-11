### Description

This call disables a specific disturbance `_Crime` for a given `_Character`.

### Further Information

This call is useful when you want a character who possesses the tag necessary to react to a given disturbance to not react to said disturbance.

### Full Definitions

`call CharacterDisableCrime((CHARACTER)_Character, (STRING)_Crime)`

### Example(s)

```
IF
EntityEvent(_Character, "DisableMySpecialCrime")
THEN
CharacterDisableCrime((CHARACTER)_Character, "MySpecialCrime");
```

### See Also

- [BlockNewCrimeReactions](BlockNewCrimeReactions.md)
- [CharacterEnableCrime](CharacterEnableCrime.md)
- [CharacterEnableAllCrimes](CharacterEnableAllCrimes.md)
- [CharacterDisableAllCrimes](CharacterDisableAllCrimes.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterDisableCrime)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterDisableCrime)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterDisableCrime)
