### Description

Event thrown when a Character flees a combat.

Parameters:

- `_Participant`: Character that fled the combat.
- `_CombatGuid`: Combat that was fled from.

### Further Information

Systemically leaving combat due to large distance is not considered fleeing from combat and will therefore **not** fire a `FleeFromCombat` event. The event is only fired when players manually flee a combat with the “Flee Combat” button of the UI.

### Full Definitions

`event FleeFromCombat((GUIDSTRING)_Participant, (GUIDSTRING)_CombatGuid)`

### Example(s)

```
IF
FleeFromCombat(_Player,_CombatID)
AND
DB_PartyMembers((CHARACTER)_Player)
THEN
DB_CombatFlee_WaitForCombatLeave(_Player,_CombatID);
```

### See Also

- [IsInCombat](../Queries/IsInCombat.md)
- [LeftCombat](LeftCombat.md)
- [Teleported](Teleported.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FleeFromCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=FleeFromCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=FleeFromCombat)
