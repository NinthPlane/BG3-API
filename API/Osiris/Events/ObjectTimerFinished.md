### Description

An event called when a `_Timer` previously set on an `_Object` has successfully reached the end of the allotted time put on there originally. Used to catch the timers finishing and have calls played as a result of it.

### Further Information

This is specifically for timers centered around Objects. For Global timers, instead use [TimerFinished](TimerFinished.md).

### Full Definitions

`event ObjectTimerFinished((GUIDSTRING)_Object, (STRING)_Timer)`

### Example(s)

```
IF
ObjectTimerFinished((GUIDSTRING)_Object, (STRING)_Timer)
AND
_Timer == ("TEST_ObjectDies")
THEN
Die(_Object);
```

### See Also

- [TimerFinished](TimerFinished.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ObjectTimerFinished)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ObjectTimerFinished)
- [Source](https://docs.baldursgate3.game/index.php?title=ObjectTimerFinished)
