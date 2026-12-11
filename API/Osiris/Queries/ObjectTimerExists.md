### Description

A query to check if there is an existing `_Timer` attached to an `_Object` that has been launched and exists. Timers cease to exist when they have been Cancelled or Finished.

### Full Definitions

`query ObjectTimerExists((GUIDSTRING)_Entity, (STRING)_Timer, [out](INTEGER)_Exists)`

### Example(s)

```
IF
Died(_Object)
AND
ObjectTimerExists(_Object, _Timer, 1)
THEN
ObjectTimerCancel(_Object, (STRING)_Timer);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ObjectTimerExists)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ObjectTimerExists)
- [Source](https://docs.baldursgate3.game/index.php?title=ObjectTimerExists)
