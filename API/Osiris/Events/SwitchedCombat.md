### Description

When two sets of characters in combat get so close together that the combats are merged, each object in one of those combats gets added to the other combat.

Parameters:

- `_Object`: The object that was moved from one combat to the other.
- `_OldCombatGuid`: GUID that identifies the old combat (the combat being merged into another one).
- `_NewCombatGuid`: GUID that identifies the new combat (the combat into which the old one is getting merged).

### Further Information

- Once all objects from `_OldCombatGuid` have been merged into `_NewCombatGuid`, the first combat ends.
- Note that this does not create a new combat, it just merges one into the other. Example:
  - Object `_A` and `_B` are in combat `_C`. Object `_X` and `_Y` are in combat `_Z`.
  - Combat merge happens. `_C` gets merged into `_Z`.
  - `_A` and `_B` will fire a `SwitchedCombat` event, the parameters of which will be `SwitchedCombat(_A, _C, _Z)` and `SwitchedCombat(_B, _C, _Z)` respectively.
  - After both `_A` and `_B` have finished switching combats, combat `_C` will end. Now, `_A`, `_B`, `_X` and `_Y` are all part of combat `_Z`.

### Full Definitions

`event SwitchedCombat((GUIDSTRING)_Object, (GUIDSTRING)_OldCombatGuid, (GUIDSTRING)_NewCombatGuid)`

### Example(s)

```
IF
SwitchedCombat(_Cultist,_OldCombatID,_NewCombatID)
AND
DB_Park_Cultists(_Cultist)
AND
DB_Park_CombatGUID(_OldCombatID)
THEN
DB_Park_CombatGUID(_NewCombatID);
NOT DB_Park_CombatGUID(_OldCombatID);
```

### See Also

- [CombatEnded](CombatEnded.md)
- [EndCombat](../Calls/EndCombat.md)
- [CombatIsActive](../Queries/CombatIsActive.md)
- [IsInCombat](../Queries/IsInCombat.md)
- [CombatStarted](CombatStarted.md)
- [EnterCombatFailed](EnterCombatFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SwitchedCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SwitchedCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=SwitchedCombat)
