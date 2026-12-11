### Description

Changes the behavior of a sound trigger.

Calling `TriggerSetSoundState` will set `_StateGroup` to `_State` on `_Trigger`.

If `_Recursive` is set to 1, this will also be done for other sound triggers that are contained within `_Trigger`.

### Full Definitions

`call TriggerSetSoundState((TRIGGER)_Trigger, (STRING)_StateGroup, (STRING)_State, (INTEGER)_Recursive)`

### Example(s)

```
PROC
PROC_Camp_SetModeToDay()
AND
DB_Camp(_Camp, _, _CampArea, _)
AND
DB_Camp_Ambiance(_Camp,_AtmosphereTrigger,_DayAtmo,_NightAtmo,_LightingTrigger,_DayLight,_NightLight,_SoundTrigger)
AND
Exists(_CampArea,1)
AND
GetRegion(_CampArea, _Region)
AND
DB_CurrentLevel(_Region)
THEN
TriggerSetAtmosphere(_AtmosphereTrigger,_DayAtmo);
TriggerSetLighting(_LightingTrigger,_DayLight);
TriggerSetSoundState(_SoundTrigger,"AMB_TimeofDay","Day",0);
```

### See Also

- [TriggerSetSoundRTPC](TriggerSetSoundRTPC.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerSetSoundState)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerSetSoundState)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerSetSoundState)
