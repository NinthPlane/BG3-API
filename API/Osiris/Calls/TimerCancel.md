### Description

A call to make an existing Global `_Timer` stop and end. Will only work if a timer has already been launched.

### Further Information

For Object based timers, instead use call [ObjectTimerCancel](ObjectTimerCancel.md).

For Real Time timers, instead use call [RealtimeObjectTimerCancel](RealtimeObjectTimerCancel.md).

### Full Definitions

`call TimerCancel((STRING)_Timer)`

### Example(s)

```
IF
Died(_Player)
AND
TimerExists(_Timer)
THEN
TimerCancel((STRING)_Timer);
```

### See Also

- [ObjectTimerCancel](ObjectTimerCancel.md)
- [RealtimeObjectTimerCancel](RealtimeObjectTimerCancel.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TimerCancel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TimerCancel)
- [Source](https://docs.baldursgate3.game/index.php?title=TimerCancel)
