### Description

A call to make an existing `_Timer` pause, but not end. It will remain in that state unless resumed or cancelled. Will only work if a timer has already been launched.

### Further Information

This applies to any existing timer, whether Object, Realtime or Global.

### Full Definitions

`call TimerPause((STRING)_Timer)`

### Example(s)

```
IF
EnteredTrigger(_Player, _Trigger)
AND
DB_Players(_Player)
AND
DB_SafeZone(_Trigger)
THEN
TimerPause((STRING)_Timer)
```

### See Also

- [TimerUnpause](TimerUnpause.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TimerPause)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TimerPause)
- [Source](https://docs.baldursgate3.game/index.php?title=TimerPause)
