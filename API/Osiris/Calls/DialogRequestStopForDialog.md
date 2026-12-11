### Description

Terminates all instances of `_Dialog` in which the `_Speaker` is currently involved in.

### Full Definitions

`call DialogRequestStopForDialog((DIALOGRESOURCE)_Dialog, (GUIDSTRING)_Speaker)`

### Example(s)

```
IF
EnteredTrigger(_DEN_Griefling, _DEN_MidAvengePoint)
AND
DB_State_Current(_DEN_Griefling, "DEN_Griefling_CapturedGoblin", "DEN_Griefling_State_Avenge")
THEN
DialogRequestStopForDialog(_DEN_CapturedGoblin_AD_Guards, S_DEN_Griefling);
PROC_TryStartAD(_DEN_CapturedGoblin_AD_Guards, _DEN_Griefling);
```

### See Also

- [DialogRequestStop](DialogRequestStop.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogRequestStopForDialog)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DialogRequestStopForDialog)
- [Source](https://docs.baldursgate3.game/index.php?title=DialogRequestStopForDialog)
