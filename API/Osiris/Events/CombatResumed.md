### Description

Event that fires whenever a combat is resumed. For a combat to be resumed, it first needs to be paused.

Parameters:

- `_CombatGuid`: The combat that was resumed.

### Further Information

Combats usually get paused due to dialogs starting mid-combat, but they can be manually paused using a call PauseCombat call. If you do so, make sure the combat gets eventually resumed, as this can easily create softlocks.

### Full Definitions

`event CombatResumed((GUIDSTRING)_CombatGuid)`

### Example(s)

```
IF
CombatResumed(_ID)
AND
DB_GLO_NarrativeCombat_ID("FinalCombat",_ID)
AND
DB_Helm_FinalCombatPaused(1)
THEN
NOT DB_Helm_FinalCombatPaused(1);
```

### See Also

- [PauseCombat](../Calls/PauseCombat.md)
- [ResumeCombat](../Calls/ResumeCombat.md)
- [CombatStarted](CombatStarted.md)
- [CombatEnded](CombatEnded.md)
- [IsInCombat](../Queries/IsInCombat.md)
- [EnteredCombat](EnteredCombat.md)
- [LeftCombat](LeftCombat.md)
- [CombatPaused](CombatPaused.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CombatResumed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CombatResumed)
- [Source](https://docs.baldursgate3.game/index.php?title=CombatResumed)
