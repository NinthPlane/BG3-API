### Description

Gives character `_Character` a number of inspiration points (`_Amount`, a real number), with optional “reason“ and “description“ strings that correlate to translated string keys.

### Further Information

Should not be used outside of debug or modding purposes. Inspiration points are normally awarded by code, through completing background goals. See [AddBackgroundGoal](AddBackgroundGoal.md).

### Full Definitions

`call GiveInspirationPoints((CHARACTER)_Character, (REAL)_Amount, (STRING)_OptionalReason_LocalizedTextKey, (STRING)_OptionalDescription_LocalizedTextKey)`

### Example(s)

```
IF
FlagSet(_Debug_AddInspiration_4, _Char, _)
THEN
GiveInspirationPoints((CHARACTER)_Char, 4.0, "", "");
ClearFlag(_Debug_AddInspiration_4, _Char);
```

### See Also

- [AddBackgroundGoal](AddBackgroundGoal.md)
- [BackgroundGoalRewarded](../Events/BackgroundGoalRewarded.md)
- [BackgroundGoalFailed](../Events/BackgroundGoalFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GiveInspirationPoints)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GiveInspirationPoints)
- [Source](https://docs.baldursgate3.game/index.php?title=GiveInspirationPoints)
