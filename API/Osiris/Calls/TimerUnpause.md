### Description

A call to make an existing `_Timer` end the current pause applied to it. Will only work if a timer has already been launched, then paused.

### Further Information

This applies to any existing timer, whether Object, Realtime or Global.

### Full Definitions

`call TimerUnpause((STRING)_Timer)`

### Example(s)

```
IF
LeftTrigger(_Player, _Trigger)
AND
DB_Players(_Player)
AND
DB_SafeZone(_Trigger)
THEN
TimerUnpause((STRING)_Timer)
```

### See Also

- [TimerPause](TimerPause.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TimerUnpause)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TimerUnpause)
- [Source](https://docs.baldursgate3.game/index.php?title=TimerUnpause)
