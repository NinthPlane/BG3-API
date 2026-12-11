### Description

Used to enable or disable crowd triggers spawning crowd NPCs.

### Further Information

Using this call to disable crowd spawning will not despawn crowd characters produced by this crowd trigger on its own: for that either [TriggerDespawnCrowd](TriggerDespawnCrowd.md) or [TriggerSetCrowdBehaviour](TriggerSetCrowdBehaviour.md) need to be used.

### Full Definitions

`call TriggerSetCrowdSpawningEnable((TRIGGER)_Trigger, (INTEGER)_Enable)`

### Example(s)

```
IF
FlagSet((FLAG)_State_CiviliansPanicked,_,_)
AND
DB_CountingHouse_CrowdTriggers(_CrowdTrigger)
THEN
TriggerSetCrowdBehaviour(_CrowdTrigger, CROWDBEHAVIOUR.Flee);
TriggerSetCrowdSpawningEnable((TRIGGER)_CrowdTrigger,0);
```

### See Also

- [TriggerDespawnCrowd](TriggerDespawnCrowd.md)
- [TriggerSetCrowdBehaviour](TriggerSetCrowdBehaviour.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerSetCrowdSpawningEnable)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerSetCrowdSpawningEnable)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerSetCrowdSpawningEnable)
