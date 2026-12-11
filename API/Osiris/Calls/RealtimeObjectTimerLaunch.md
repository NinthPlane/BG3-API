### Description

A call to make when you want a `_Timer` to activate related to a particular `_Object`, such as if you wish for an object to do something after the player tries to use it. This particular one ignores Turn Based Mode and instead only runs in Real Time. The time for this in Osiris always set in milliseconds.

### Further Information

For Global timers, instead use call [TimerLaunch](TimerLaunch.md).

There is also a variant in [ObjectTimerLaunch](ObjectTimerLaunch.md) which works similarly, but will also make the timer listen for Turn Based Mode and calculate the remaining time based on that.

### Full Definitions

`call RealtimeObjectTimerLaunch((GUIDSTRING)_Entity, (STRING)_Timer, (INTEGER)_Time)`

### Example(s)

```
IF
UseStarted(_Player, _Entity)
THEN
RealtimeObjectTimerLaunch((GUIDSTRING)_Entity, (STRING) _Timer, (INTEGER)_Time);
```

### See Also

- [RealtimeObjectTimerCancel](RealtimeObjectTimerCancel.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RealtimeObjectTimerLaunch)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RealtimeObjectTimerLaunch)
- [Source](https://docs.baldursgate3.game/index.php?title=RealtimeObjectTimerLaunch)
