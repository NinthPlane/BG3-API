### Description

Creates a narrative combat ID.

### Further Information

- Narrative combat IDs are different from normal combat IDs in that they ignore **ALL** combat generics (ending combat, removing dead characters on death, entering combat, ending combat, etc.) and will not merge with normal combat.
  - This makes narrative combat fairly bug prone. It’s usually best to reserve narrative combat for extreme circumstances within very contained environments.
- Script is responsible for **ALL** handling of narrative combat.
- It is possible for this combat to exist without any combat entities, which makes tracking the combat very important.

### Full Definitions

`query CreateNarrativeCombat([out](GUIDSTRING)_CombatGuid)`

### Example(s)

```
PROC
PROC_EXA_Example_StartNarrativeCombat()
AND
CreateNarrativeCombat(_ID)
THEN
DB_EXA_Example_NarrativeCombatID(_ID);
```

### See Also

- [DestroyNarrativeCombat](../Calls/DestroyNarrativeCombat.md)
- [SetInNarrativeCombat](../Calls/SetInNarrativeCombat.md)
- [IsInNarrativeCombat](IsInNarrativeCombat.md)
- [IsNarrativeCombat](IsNarrativeCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CreateNarrativeCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CreateNarrativeCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=CreateNarrativeCombat)
