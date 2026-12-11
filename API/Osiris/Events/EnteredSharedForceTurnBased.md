### Description

This event fires when an entity enters Shared Turn based mode. Returns the entity (`_Object`) and the `_ZoneId`.

### Further Information

The returned `_ZoneId` can later be used in `EnterSharedTurnBaseMode` call to add additional player characters that were not available when the shared turn based mode was started.

### Full Definitions

`event EnteredSharedForceTurnBased((GUIDSTRING)_Object, (GUIDSTRING)_ZoneId)`

### Example(s)

```
IF
EnteredSharedForceTurnBased(_Player, _Zone)
THEN
DB_CRE_SharedForceTurnBasedZone(_Zone);

IF
CombatEnded(_CombatID)
AND
DB_CRE_PlayersInCombatAtFTBStart(_CombatID, _Players)
AND
DB_CRE_SharedForceTurnBasedZone(_Zone)
THEN
EnterSharedTurnBaseMode(_Players, _Zone);
NOT DB_CRE_PlayersInCombatAtFTBStart(_CombatID, _Players);
```

### See Also

- [SharedTurnBaseMode](../Calls/SharedTurnBaseMode.md)
- [EnterSharedTurnBaseMode](../Calls/EnterSharedTurnBaseMode.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EnteredSharedForceTurnBased)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EnteredSharedForceTurnBased)
- [Source](https://docs.baldursgate3.game/index.php?title=EnteredSharedForceTurnBased)
