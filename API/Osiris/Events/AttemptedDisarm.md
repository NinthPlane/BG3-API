### Description

Sent when a `_Character` finishes trying to disarming a `_DisarmableItem` with an `_ItemUsedToDisarm`, with 0 in the `_Bool` if they failed to disarm it and 1 if they succeeded.

### Full Definitions

`event AttemptedDisarm((ITEM)_DisarmableItem, (CHARACTER)_Character, (ITEM)_ItemUsedToDisarm, (INTEGER)_Bool)`

### Example(s)

```
IF
AttemptedDisarm(_AlarmTrigger,_,_,1)
AND
DB_CountingHouse_AlarmTriggers((ITEM)_AlarmTrigger,_AlarmFlag,_Tag)
THEN
RemoveStatus(_AlarmTrigger,"ALARMMACHINE_TRIGGERED");
RemoveStatus(_AlarmTrigger,"ALARMMACHINE_ACTIVE");
SetDisableUse((ITEM)_AlarmTrigger,1);
```

### See Also

- [StoppedDisarmingTrap](StoppedDisarmingTrap.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AttemptedDisarm)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AttemptedDisarm)
- [Source](https://docs.baldursgate3.game/index.php?title=AttemptedDisarm)
