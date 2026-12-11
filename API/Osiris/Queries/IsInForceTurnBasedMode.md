### Description

Checks if a given `_PlayerCharacter` is in Turn Based mode, `_IsInFTB` returns 1 if yes, and 0 if no.

### Full Definitions

`query IsInForceTurnBasedMode((CHARACTER)_PlayerCharacter, [out](INTEGER)_IsInFTB)`

### Example(s)

```
IF
EntityEvent(_, "UND_Bulette_TriggerSpawn")
AND
DB_UND_Bulette_IsActive(_ActiveEncounter)
AND
DB_UND_Bulette_CombatArenas(_ActiveEncounter, _ArenaTrigger)
AND
DB_InRegion(_Player, _ArenaTrigger)
AND
DB_Players(_Player)
AND
GetDistanceTo(_Player, _Bulette_BurrowHelper, _Dist)
AND
_Dist < 15.0
AND
IsInCombat(_Player, 0)
AND
IsInForceTurnBasedMode(_Player, 0)
THEN
ForceTurnBasedMode(_Player, 1);
```

### See Also

- [ForceTurnBasedMode](../Calls/ForceTurnBasedMode.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsInForceTurnBasedMode)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsInForceTurnBasedMode)
- [Source](https://docs.baldursgate3.game/index.php?title=IsInForceTurnBasedMode)
