### Description

Thrown when the `_Character` of an user has **long rested**. `_IsFullRest` indicates with a bool whether that player had a **full** or **half rest**.

### Further Information

- `_IsFullRest`
  - **1** - Is a full rest.
  - **0** - Is a half rest.

### Full Definitions

`event UserCharacterLongRested((CHARACTER)_Character, (INTEGER)_IsFullRest)`

### Example(s)

```
IF
UserCharacterLongRested((CHARACTER)_Player, (INTEGER)_IsFullRest)
THEN
DB_CAMP_CharacterLongRested(_Player);
PROC_LongRest_Player(_Player, _IsFullRest);
```

### See Also

- [RequestLongRest](../Calls/RequestLongRest.md)
- [LongRestCancelled](LongRestCancelled.md)
- [LongRestFinished](LongRestFinished.md)
- [LongRestStarted](LongRestStarted.md)
- [LongRestStartFailed](LongRestStartFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UserCharacterLongRested)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UserCharacterLongRested)
- [Source](https://docs.baldursgate3.game/index.php?title=UserCharacterLongRested)
