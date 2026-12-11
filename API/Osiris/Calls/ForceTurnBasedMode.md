### Description

Creates a new or removes an existing force-turn-based (FTB) zone around `_PlayerCharacter`. This places that character and all characters and items within a radius defined in stats in FTB mode, or removes them again from it.

### Further Information

Does nothing if `_PlayerCharacter` is invalid, not a player character, or it is already in any kind of FTB (shared or not).

### Full Definitions

`call ForceTurnBasedMode((CHARACTER)_PlayerCharacter, (INTEGER)_OnOff)`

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

- [IsInForceTurnBasedMode](../Queries/IsInForceTurnBasedMode.md)
- [LeftForceTurnBased](../Events/LeftForceTurnBased.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ForceTurnBasedMode)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ForceTurnBasedMode)
- [Source](https://docs.baldursgate3.game/index.php?title=ForceTurnBasedMode)
