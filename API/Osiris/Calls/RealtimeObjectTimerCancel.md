### Description

A call to make an existing `_Timer` stop and end that was set on a particular `_Object`, that specifically runs in Real Time only and ignores Turn Based Mode. Will only work if a timer has already been launched.

### Further Information

For Global timers, instead use [TimerCancel](TimerCancel.md).

For timers that need to factor in Turn Based Mode, instead use [ObjectTimerCancel](ObjectTimerCancel.md).

### Full Definitions

`call RealtimeObjectTimerCancel((GUIDSTRING)_Entity, (STRING)_Timer)`

### Example(s)

```
IF
Died(_Player)
THEN
RealtimeObjectTimerCancel((GUIDSTRING)_Player, (STRING)_Timer, (INTEGER)_Time);
```

### See Also

- [TimerCancel](TimerCancel.md)
- [ObjectTimerCancel](ObjectTimerCancel.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RealtimeObjectTimerCancel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RealtimeObjectTimerCancel)
- [Source](https://docs.baldursgate3.game/index.php?title=RealtimeObjectTimerCancel)
