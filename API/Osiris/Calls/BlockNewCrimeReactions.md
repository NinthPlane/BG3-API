### Description

This call blocks a given `_Character` from investigating/reacting to any disturbances if `_Block` is set to **1**. Setting `_Block` to **0** will allow investigations and reactions to happen again.

### Further Information

This call is **reference-counted**. Reactions will only be re-enabled after they have been unblocked **as many times as they have been blocked**.

Keep this in mind as other scripts unrelated to yours may block new crime reactions.

This call is useful when you want to temporarily block crimes on a character.

### Full Definitions

`call BlockNewCrimeReactions((CHARACTER)_Character, (INTEGER)_Block)`

### Example(s)

```
IF
EntityEvent((CHARACTER)_Character, "BlockNewCrimeReactionsTemporarily")
THEN
ObjectTimerLaunch(_Character, "RestoreCrimeReactions", 60000);
BlockNewCrimeReactions(_Character, 1);

IF
ObjectTimerFinished((CHARACTER)_Character, "RestoreCrimeReactions")
THEN
BlockNewCrimeReactions(_Character, 0);
```

### See Also

- [CharacterEnableCrime](CharacterEnableCrime.md)
- [CharacterEnableAllCrimes](CharacterEnableAllCrimes.md)
- [CharacterDisableCrime](CharacterDisableCrime.md)
- [CharacterDisableAllCrimes](CharacterDisableAllCrimes.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+BlockNewCrimeReactions)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=BlockNewCrimeReactions)
- [Source](https://docs.baldursgate3.game/index.php?title=BlockNewCrimeReactions)
