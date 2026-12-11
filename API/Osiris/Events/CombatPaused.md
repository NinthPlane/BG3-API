### Description

Event that fires whenever a combat is paused.

Parameters:

- `_CombatGuid`: The combat that got paused.

### Further Information

- Most usual the reason for combat getting paused is a dialog starting mid-combat, but can be done directly from script using call PauseCombat call. Use call ResumeCombat call to remove the pause.
- A paused combat will not progress to the next round even if all objects in the initiative queue have ended their turn.

### Full Definitions

`event CombatPaused((GUIDSTRING)_CombatGuid)`

### Example(s)

```
IF
CombatPaused(_ID)
AND
DB_GLO_NarrativeCombat_ID("FinalCombat",_ID)
AND
NOT DB_Helm_FinalCombatPaused(1)
THEN
DB_Helm_FinalCombatPaused(1);
```

### See Also

- [PauseCombat](../Calls/PauseCombat.md)
- [ResumeCombat](../Calls/ResumeCombat.md)
- [CombatStarted](CombatStarted.md)
- [CombatEnded](CombatEnded.md)
- [IsInCombat](../Queries/IsInCombat.md)
- [EnteredCombat](EnteredCombat.md)
- [LeftCombat](LeftCombat.md)
- [CombatResumed](CombatResumed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CombatPaused)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CombatPaused)
- [Source](https://docs.baldursgate3.game/index.php?title=CombatPaused)
