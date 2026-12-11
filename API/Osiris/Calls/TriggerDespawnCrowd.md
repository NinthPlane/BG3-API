### Description

Immediately despawns all crowds characters spawned by the crowd trigger.

### Full Definitions

`call TriggerDespawnCrowd((TRIGGER)_Trigger)`

### Example(s)

```
IF
TimerFinished("ForceRemoveEntranceCrowds")
AND
DB_CrowdsAtEntrance(_CrowdTrigger)
THEN
TriggerDespawnCrowd((TRIGGER)_CrowdTrigger);
```

### See Also

- [TriggerSetCrowdSpawningEnable](TriggerSetCrowdSpawningEnable.md)
- [TriggerSetCrowdBehaviour](TriggerSetCrowdBehaviour.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerDespawnCrowd)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerDespawnCrowd)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerDespawnCrowd)
