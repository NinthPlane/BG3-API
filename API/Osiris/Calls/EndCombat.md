### Description

Every time a combat starts between two entities, a `GUID` is generated and assigned to the combat. To force end the combat, calling `EndCombat` and passing it the `GUID`that was generated will end the combat.

### Further Information

- A common practice is to track the `GUID` is to fetch it from the [CombatStarted](../Events/CombatStarted.md) event and store it in a DB. Or you may get the `GUID` for a combat by querying an entity that is in the combat with `CombatGetGuidFor`.
- When two active combats merge (two different combats combining into one), only one `GUID` will be used and the other discarded. It’s good practice to track the combat in a DB and updated the `GUID` with [SwitchedCombat](../Events/SwitchedCombat.md).
- Ending combat with this call will not prevent generic hostile reactions to resume and start a new combat, so if two characters who are hostile are in view of each other when you end combat, they will react and enter combat with each other.
  - One way to prevent this is to change the faction relation between the entities before ending the combat [SetRelation](SetRelation.md) or changing their faction [SetFaction](SetFaction.md).

### Full Definitions

`call EndCombat((GUIDSTRING)_CombatGuid)`

### Example(s)

```
IF
EnteredCombat(_EXA_ExampleLeader, _CombatGUID)
AND
DB_Players(_Player)
AND
IsInCombat(_Player, 1)
AND
CombatGetGuidFor(_Player, _CombatGUID) //Compares the Combat ID of the player with the ExampleLeader
THEN
DB_Example_CombatID(_CombatGUID);
IF
Died(_EXA_ExampleLeader)
AND
DB_Example_CombatID(_CombatGUID)
THEN
EndCombat(_CombatGUID);
NOT DB_Example_CombatID(_CombatGUID);
```

### See Also

- [EnterCombat](EnterCombat.md)
- [CombatStarted](../Events/CombatStarted.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EndCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EndCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=EndCombat)
