### Description

Removes the specific passive based on the inputted `_PassiveID` from the the `_Entity`.

### Full Definitions

`call RemovePassive((GUIDSTRING)_Entity, (STRING)_PassiveID)`

### Example(s)

```
IF
EntityEvent((CHARACTER)_Face, "Tollhouse_FaceTeleported")
THEN
PlayEffect(_Face, VFX_Enemies_Visage_Teleport_Arrival);
PROC_SetOnStage(_Face, 1);
NOT DB_IgnoreAssault(_Face);
PROC_CharacterEnableAllCrimes(_Face);
RemoveStatus(_Face, "TOLLHOUSE_SHADOWVISAGE");
RemovePassive(_Face, "Surprise_Immunity");
```

### See Also

- [AddPassive](AddPassive.md)
- [TogglePassive](TogglePassive.md)
- [HasPassive](../Queries/HasPassive.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemovePassive)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemovePassive)
- [Source](https://docs.baldursgate3.game/index.php?title=RemovePassive)
