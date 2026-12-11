### Description

Sets behavior of all crowd characters spawned by the crowd trigger to either: Cower, Disperse or Flee.

### Full Definitions

`call TriggerSetCrowdBehaviour((TRIGGER)_Trigger, (CROWDBEHAVIOUR)_Behaviour)`

### Example(s)

```
IF
FlagSet((FLAG)_State_CiviliansPanicked,_,_)
AND
DB_CrowdTriggers(_CrowdTrigger)
THEN
TriggerSetCrowdBehaviour(_CrowdTrigger, CROWDBEHAVIOUR.Flee);
TriggerSetCrowdSpawningEnable((TRIGGER)_CrowdTrigger,0);
```

### See Also

- [TriggerSetCrowdSpawningEnable](TriggerSetCrowdSpawningEnable.md)
- [TriggerDespawnCrowd](TriggerDespawnCrowd.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerSetCrowdBehaviour)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerSetCrowdBehaviour)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerSetCrowdBehaviour)
