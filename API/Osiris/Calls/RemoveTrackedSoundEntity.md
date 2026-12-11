### Description

Calling `RemoveTrackedSoundEntity` will stop tracking `_Object` as a tracked sound entity.

### Full Definitions

`call RemoveTrackedSoundEntity((GUIDSTRING)_Object)`

`proc PROC_RemoveFromTrackedSoundEntity((CHARACTER)_Character)`

### Example(s)

```
IF
FlagSet(_StopMusicFlag, _, _)
AND
DB_TieflingBard_StopMusicFlags(_StopMusicFlag)
THEN
PROC_TieflingBard_CrittersLeave();
PROC_RemoveFromTrackedSoundEntity((CHARACTER)_Bard);

PROC
PROC_RemoveFromTrackedSoundEntity((CHARACTER)_Character)
THEN
SetForceUpdate(_Character, 0);
RemoveTrackedSoundEntity(_Character);
```

### See Also

- [AddTrackedSoundEntity](AddTrackedSoundEntity.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveTrackedSoundEntity)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveTrackedSoundEntity)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveTrackedSoundEntity)
