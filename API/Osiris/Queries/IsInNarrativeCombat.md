### Description

Confirms if the entity is in a narrative combat.

### Full Definitions

`query IsInNarrativeCombat((GUIDSTRING)_Entity, (GUIDSTRING)_CombatGuid, [out](INTEGER)_Bool)`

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

### See Also

- [DestroyNarrativeCombat](../Calls/DestroyNarrativeCombat.md)
- [CreateNarrativeCombat](CreateNarrativeCombat.md)
- [SetInNarrativeCombat](../Calls/SetInNarrativeCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsInNarrativeCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsInNarrativeCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=IsInNarrativeCombat)
