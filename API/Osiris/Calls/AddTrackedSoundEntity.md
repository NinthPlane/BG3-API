### Description

Calling `AddTrackedSoundEntity` will begin to track `_Object` as a tracked sound entity with `_RtpcName`.

### Further Information

- `_RtpcName` can be an empty string.

### Full Definitions

`call AddTrackedSoundEntity((GUIDSTRING)_Object, (STRING)_RtpcName)`

`proc PROC_AddToTrackedSoundEntity((CHARACTER)_Character, (TRIGGER)_Region)`

### Example(s)

```
IF
EnteredTrigger(_Player, _BardSingArea)
AND
DB_Players(_Player)
AND
QRY_OnlyOnce("RangerDen_AddToTrackedSoundEntity")
THEN
PROC_AddToTrackedSoundEntity(_Bard,(TRIGGER)_RangerDen_SUB);

PROC
PROC_AddToTrackedSoundEntity((CHARACTER)_Character,(TRIGGER)_Region)
THEN
DB_Audio_TrackedSoundEntity(_Region,_Character);
SetForceUpdate(_Character, 1);
AddTrackedSoundEntity(_Character,"");
```

### See Also

- [RemoveTrackedSoundEntity](RemoveTrackedSoundEntity.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddTrackedSoundEntity)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddTrackedSoundEntity)
- [Source](https://docs.baldursgate3.game/index.php?title=AddTrackedSoundEntity)
