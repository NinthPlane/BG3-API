### Description

Changes the behavior of a sound trigger.

Calling `TriggerSetSoundRTPC` will set the Wwise real-time parameter control `_Name` to `_Value` on `_Trigger`.

If `_Recursive` is set to 1, this will also be done for other sound triggers that are contained within `_Trigger`.

### Full Definitions

`call TriggerSetSoundRTPC((TRIGGER)_Trigger, (STRING)_Name, (REAL)_Value, (INTEGER)_Recursive)`

### Example(s)

```
IF
FlagCleared(_UnfortunateGnome_State_Fast, _, _)
THEN
TriggerSetSoundRTPC((TRIGGER)Amb_SV_Forest_QD, "SE_Windmill_A_Speed", 50.0, 1);
```

### See Also

- [TriggerSetSoundState](TriggerSetSoundState.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerSetSoundRTPC)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerSetSoundRTPC)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerSetSoundRTPC)
