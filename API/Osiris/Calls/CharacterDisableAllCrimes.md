### Description

This call disables **all disturbances** for a given `_Character`.

### Further Information

This call is useful when you have characters that are disabled in unconventional ways. You don’t have to worry about characters that are sleeping or knocked out, but if you do some custom work where a character is say, restrained, it would make sense to disable all crimes on the character.

### Full Definitions

`call CharacterDisableAllCrimes((CHARACTER)_Character)`

### Example(s)

```
IF
StatusApplied(_Character, "CANNOTREACTTOCRIMESSTATUS", _, _)
THEN
CharacterDisableAllCrimes((CHARACTER)_Character);
```

### See Also

- [BlockNewCrimeReactions](BlockNewCrimeReactions.md)
- [CharacterEnableCrime](CharacterEnableCrime.md)
- [CharacterEnableAllCrimes](CharacterEnableAllCrimes.md)
- [CharacterDisableCrime](CharacterDisableCrime.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterDisableAllCrimes)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterDisableAllCrimes)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterDisableAllCrimes)
