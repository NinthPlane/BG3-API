### Description

A call to make an existing `_Timer` stop and end that was set on a particular `_Object`. Will only work if a timer has already been launched.

### Further Information

For Global timers, instead use call [TimerCancel](TimerCancel.md).

For Real Time timers, instead use call [RealtimeObjectTimerCancel](RealtimeObjectTimerCancel.md).

### Full Definitions

`call ObjectTimerCancel((GUIDSTRING)_Entity, (STRING)_Timer)`

### Example(s)

```
IF
Died(_Player)
AND
ObjectTimerExists(_Player, _Timer, 1)
THEN
ObjectTimerCancel((GUIDSTRING)_Player, (STRING)_Timer)
```

### See Also

- [ObjectQuestTimerLaunch](ObjectQuestTimerLaunch.md)
- [RealtimeObjectTimerCancel](RealtimeObjectTimerCancel.md)
- [TimerCancel](TimerCancel.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ObjectTimerCancel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ObjectTimerCancel)
- [Source](https://docs.baldursgate3.game/index.php?title=ObjectTimerCancel)
