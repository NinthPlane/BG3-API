### Description

This event is thrown when a disturbance with name `_Crime` is enabled on `_Character`.

### Further Information

Disturbances are enabled by default. Therefore, to receive this event, you must have disabled a disturbance beforehand. The event will be thrown when you **re-enable** it. As such, reacting to this event is usually an unnecessary extra step.

### Full Definitions

`event CrimeEnabled((CHARACTER)_Character, (STRING)_Crime)`

### See Also

- [CharacterEnableCrime](../Calls/CharacterEnableCrime.md)
- [CharacterEnableAllCrimes](../Calls/CharacterEnableAllCrimes.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeEnabled)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeEnabled)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeEnabled)
