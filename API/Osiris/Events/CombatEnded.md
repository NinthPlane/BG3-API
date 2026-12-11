### Description

Sent when a combat ends, including for the "old" combat if it got merged with another one.

Parameters:

- `_CombatGuid`: GUID of the combat that just ended.

### Full Definitions

`event CombatEnded((GUIDSTRING)_CombatGuid)`

### Example(s)

```
IF
CombatEnded(_CombatID)
AND
DB_SorcerousSundries_LorroakanCombat(_CombatID)
AND
DB_Defeated(_Lorroakan)
THEN
NOT DB_BlockedWaypointZone((TRIGGER)_RamaitzhsTower_RegionTrigger);
PROC_SorcerousSundries_RolanTryTeleportToRamazith((CHARACTER)_Prodigy);
```

### See Also

- [EndCombat](../Calls/EndCombat.md)
- [CombatIsActive](../Queries/CombatIsActive.md)
- [IsInCombat](../Queries/IsInCombat.md)
- [CombatStarted](CombatStarted.md)
- [EnterCombat](../Calls/EnterCombat.md)
- [LeftCombat](LeftCombat.md)
- [FleeFromCombat](FleeFromCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CombatEnded)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CombatEnded)
- [Source](https://docs.baldursgate3.game/index.php?title=CombatEnded)
