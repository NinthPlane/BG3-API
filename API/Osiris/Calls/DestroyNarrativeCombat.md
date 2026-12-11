### Description

Destroys the `_CombatGuid` for a narrative combat.

### Further Information

- For normal combat, the engine will typically handle the creation and destruction of a combat GUID. For narrative combat, it’s handled by script.
- As narrative combat GUIDs can exist without any attached combat entities, it’s important to track the GUID and destroy it when it’s no longer needed.
- When a narrative combat is destroyed, it will end the combat for all the participating entities.
  - Once destroyed, generics will resume for them, so if the entities are hostile to each other, a normal combat will start after the narrative combat ends.

### Full Definitions

`call DestroyNarrativeCombat((GUIDSTRING)_CombatGuid)`

### Example(s)

```
PROC
PROC_EXA_Example_EndNarrativeCombat()
AND
DB_EXA_Example_NarrativeCombatID(_ID)
THEN
DestroyNarrativeCombat(_ID);
NOT DB_EXA_Example_NarrativeCombatID(_ID);
```

### See Also

- [SetInNarrativeCombat](SetInNarrativeCombat.md)
- [CreateNarrativeCombat](../Queries/CreateNarrativeCombat.md)
- [IsInNarrativeCombat](../Queries/IsInNarrativeCombat.md)
- [IsNarrativeCombat](../Queries/IsNarrativeCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DestroyNarrativeCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DestroyNarrativeCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=DestroyNarrativeCombat)
