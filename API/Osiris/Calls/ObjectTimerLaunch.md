### Description

A call to make when you want a `_Timer` to activate related to a particular `_Object`, such as if you wish for an object to do something after the player tries to use it. The time for this in Osiris always set in milliseconds.

### Further Information

The advantage to `ObjectTimerLaunch` is that both Osiris and Anubis can utilise it, and it is capable of working in both real time and turn based modes.

For Global timers, instead use call [TimerLaunch](TimerLaunch.md).

There is also a variant of [RealtimeObjectTimerLaunch](RealtimeObjectTimerLaunch.md) which works similarly, but will only work in real time and ignores turn based mode.

### Full Definitions

`call ObjectTimerLaunch((GUIDSTRING)_Entity, (STRING)_Timer, (INTEGER)_Time, (INTEGER)_ShouldTickOnTurnStart)`

`call ObjectTimerLaunch((GUIDSTRING)_Entity, (STRING)_Timer, (INTEGER)_Time)`

### Example(s)

```
IF
UseStarted(_Player, _Entity)
THEN
ObjectTimerLaunch((GUIDSTRING)_Entity, (STRING)_Timer, (INTEGER)_Time, (INTEGER)_ShouldTickOnTurnStart);
```

### See Also

- [TimerLaunch](TimerLaunch.md)
- [RealtimeObjectTimerLaunch](RealtimeObjectTimerLaunch.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ObjectTimerLaunch)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ObjectTimerLaunch)
- [Source](https://docs.baldursgate3.game/index.php?title=ObjectTimerLaunch)
