### Description

Sets `_Trigger` LightingTrigger (specific trigger type) to lighting with resource uuid `_LightingUUID`.

### Further Information

- The lighting to which you try to set the trigger needs to be added to the list under its Lightings property, otherwise the call won’t work.
- After adding the lighting resource to the list build all light probes.

### Full Definitions

`call TriggerSetLighting((TRIGGER)_Trigger, (STRING)_LightingUUID)`

### Example(s)

```
PROC
PROC_ProtectionFX_On()
AND
DB_BarrierFX_Center(_Center)
THEN
TriggerSetLighting((TRIGGER)_RuinsBattlefield, "dc6c186c-c483-786c-d5a2-69c4ecfd3c57");
LoadLevelTemplate(_Haven_GameplayLight);
PROC_LoopEffect(VFX_Script_SeluneBarrier,_Center,"SeluneBarrier","SCL_Main_A","");
```

### See Also

- [TriggerResetLighting](TriggerResetLighting.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerSetLighting)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerSetLighting)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerSetLighting)
