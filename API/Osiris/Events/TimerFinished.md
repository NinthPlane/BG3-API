### Description

Thrown when `_Timer` has finished.

### Full Definitions

`event TimerFinished((STRING)_Timer)`

### Example(s)

```
IF
TimerFinished("IncurableWound_FlareUp")
THEN
PROC_IncurableWound_TryAutomatedFlareUp();
```

### See Also

- [TimerLaunch](../Calls/TimerLaunch.md)
- [TimerUnpause](../Calls/TimerUnpause.md)
- [TimerExists](../Queries/TimerExists.md)
- [ObjectTimerFinished](ObjectTimerFinished.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TimerFinished)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TimerFinished)
- [Source](https://docs.baldursgate3.game/index.php?title=TimerFinished)
