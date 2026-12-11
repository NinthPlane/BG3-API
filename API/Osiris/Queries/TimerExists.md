### Description

A query to check if there is an existing `_Timer` that has been launched and exists. Timers cease to exist when they have been Cancelled or Finished.

### Full Definitions

`query TimerExists((STRING)_Timer, [out](INTEGER)_Exists)`

### Example(s)

```
IF
Died(_Object)
AND
TimerExists(_Timer, 1)
THEN
TimerCancel((STRING)_Timer);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TimerExists)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TimerExists)
- [Source](https://docs.baldursgate3.game/index.php?title=TimerExists)
