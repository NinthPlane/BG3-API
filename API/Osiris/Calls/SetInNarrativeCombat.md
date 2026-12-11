### Description

Adds an entity to a narrative combat.

### Further Information

It is best to track characters that are in the narrative combat with a DB.

### Full Definitions

`call SetInNarrativeCombat((GUIDSTRING)_Entity, (GUIDSTRING)_CombatGuid, (INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_EXA_Example_JoinNarrativeCombat((CHARACTER)_Character)
AND
DB_EXA_Example_NarrativeCombatID(_ID)
AND
IsInNarrativeCombat(_Character, _ID, 0)
AND
NOT DB_EXA_Example_NarrativeCombatCharacter(_ID, _Character)
THEN
SetInNarrativeCombat(_Character, _ID, 1);
DB_EXA_Example_NarrativeCombatCharacter(_ID, _Character);
```

```
PROC
PROC_EXA_Example_LeaveNarrativeCombat((CHARACTER)_Character)
AND
DB_EXA_Example_NarrativeCombatCharacter(_ID, _Character)
AND
DB_EXA_Example_NarrativeCombatID(_ID)
AND
IsInNarrativeCombat(_Character, _ID, 1)
THEN
SetInNarrativeCombat(_Character, _ID, 0);
NOT NOT DB_EXA_Example_NarrativeCombatCharacter(_ID, _Character);
```

### See Also

- [DestroyNarrativeCombat](DestroyNarrativeCombat.md)
- [CreateNarrativeCombat](../Queries/CreateNarrativeCombat.md)
- [IsInNarrativeCombat](../Queries/IsInNarrativeCombat.md)
- [IsNarrativeCombat](../Queries/IsNarrativeCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetInNarrativeCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetInNarrativeCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=SetInNarrativeCombat)
