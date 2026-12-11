### Description

A call to make when you want a `_Timer` to activate, such as if you wish for countdown to begin before something explodes. The time for this in Osiris always set in milliseconds.

### Further Information

This is a Global timer, and will only run in real time - It does not follow turn based rules.

For Object timers, instead use call [ObjectTimerLaunch](ObjectTimerLaunch.md).

There is also a variant of [RealtimeObjectTimerLaunch](RealtimeObjectTimerLaunch.md) which works similarly to an Object timer, but will only work in real time and ignores turn based mode, similarly to Global timers.

### Full Definitions

`call TimerLaunch((STRING)_Timer, (INTEGER)_Time)`

### Example(s)

```
IF
LevelLoaded(_Region)
THEN
TimerLaunch((STRING)_Timer, (TIME)_Time)
```

### See Also

- [ObjectTimerLaunch](ObjectTimerLaunch.md)
- [RealtimeObjectTimerLaunch](RealtimeObjectTimerLaunch.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TimerLaunch)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TimerLaunch)
- [Source](https://docs.baldursgate3.game/index.php?title=TimerLaunch)
