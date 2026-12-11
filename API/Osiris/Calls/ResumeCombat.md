### Description

Resumes a paused combat.

### Full Definitions

`call ResumeCombat((GUIDSTRING)_CombatGuid)`

### Example(s)

```
IF
FlagSet(_EXA_Example_Event_ResumeCombat, _, _)
AND
DB_EXA_Example_PausedCombatID(_CombatGUID)
THEN
ResumeCombat(_CombatGUID);
NOT DB_EXA_Example_PausedCombatID(_CombatGUID);
```

### See Also

- [PauseCombat](PauseCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ResumeCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ResumeCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=ResumeCombat)
