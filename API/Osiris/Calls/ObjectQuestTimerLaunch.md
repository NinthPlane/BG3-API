### Description

In `ObjectQuestTimerLaunch`, a GUI element will appear to count the remaining number of rounds. This timer is unique in that it works both in Turn-Based Mode, Combat or even Real Time modes. It will still display in rounds the time remaining (Each round is 6 seconds) but can continue to count down in Real Time if desired.

This timer can be cancelled using [ObjectTimerCancel](ObjectTimerCancel.md), using an `_Entity` in the combat (whatever entity is in combat) and the name of the timer.

### Further Information

- `_Entity` is any entity, as this works inside and outside of combat.
- `_Timer`: the string identifier of the timer. This works exactly the same as other timers, like [ObjectTimerLaunch](ObjectTimerLaunch.md).
- `_LocalizedTextKey`: this is the string for a Text Key stored in the `TranslatedStringKeys` editor.
- `_Time`: In milliseconds, the timer should be on multiples of six (6000 for one turn).
- `_ShouldTickOnTurnStart`: 0 is that it should not, and 1 is that it should.

### Full Definitions

`call ObjectQuestTimerLaunch((GUIDSTRING)_Entity, (STRING)_Timer, (STRING)_LocalizedTextKey, (INTEGER)_Time, (INTEGER)_ShouldTickOnTurnStart)`

### Example(s)

```
IF
EnteredCombat(_Entity,_CombatID)
THEN
TurnBasedTimerLaunch((GUIDSTRING)_Entity, (STRING)_Timer, (STRING)_LocalizedTextKey, (INTEGER)_Time);
```

### See Also

- [ObjectTimerCancel](ObjectTimerCancel.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ObjectQuestTimerLaunch)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ObjectQuestTimerLaunch)
- [Source](https://docs.baldursgate3.game/index.php?title=ObjectQuestTimerLaunch)
