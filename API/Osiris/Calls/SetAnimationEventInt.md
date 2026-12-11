### Description

The same as [SetAnimationEvent](SetAnimationEvent.md) but with an Integer parameter `_UserParam`

The `_UserParam`is used to specify a state while keeping a standardized `_EventName`

### Further Information

See [SetAnimationEvent](SetAnimationEvent.md) for more information.

### Full Definitions

`call SetAnimationEventInt((GUIDSTRING)_Object, (STRING)_EventName, (INTEGER)_UserParam)`

### Example(s)

```
PROC
PROC_LOW_MinscHideout_SetValveIndicator((ITEM)_Valve, (INTEGER)_Level)
AND
DB_LOW_MinscHideout_ValveIndicators(_Valve, _Indicator)
THEN
SetAnimationEventInt(_Indicator, "LOW_MinscHideout_SetGuageLevel", _Level);
```

### See Also

- [SetAnimationEvent](SetAnimationEvent.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetAnimationEventInt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetAnimationEventInt)
- [Source](https://docs.baldursgate3.game/index.php?title=SetAnimationEventInt)
