### Description

Adds a `_PlayerCharacter` to an ongoing Shared Turn based zone with this `_ZoneID`.

### Further Information

- You can catch the Zone ID of a shared turn based zone using the `EnteredSharedForceTurnBased` event.
- Does nothing if `_PlayerCharacter` is invalid, not player character, or it is already in any kind of FTB (shared or not)

### Full Definitions

`call EnterSharedTurnBaseMode((CHARACTER)_PlayerCharacter, (GUIDSTRING)_ZoneID)`

### Example(s)

```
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

- [SharedTurnBaseMode](SharedTurnBaseMode.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EnterSharedTurnBaseMode)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EnterSharedTurnBaseMode)
- [Source](https://docs.baldursgate3.game/index.php?title=EnterSharedTurnBaseMode)
