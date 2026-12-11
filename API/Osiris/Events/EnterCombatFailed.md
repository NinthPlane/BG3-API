### Description

Event that is thrown after a Character or an Item fails to enter combat following call EnterCombat.

Parameters:

- `_OpponentLeft`: Object that tried to Join Combat.
- `_OpponentRight`: Object that `_OpponentLeft` tried to enter combat against.

### Further Information

- The 2 arguments are the same 2 arguments from [EnterCombat](../Calls/EnterCombat.md). So, a failed `EnterCombat(_A, _B)` will produce `EnterCombatFailed(_A, _B)`.
- Entering combat can fail because the objects are too far apart or not hostile to each other (nor to one of the other participants in the same combat, if one was already ongoing), because one of them is invisible, is offstage, cannot join combats, or is PermaDefeated.
  - Note that invisibility does get removed immediately after removing an invisibility status. Wait for the corresponding event [StatusRemoved](StatusRemoved.md) before making a [EnterCombat](../Calls/EnterCombat.md) call.

### Full Definitions

`event EnterCombatFailed((GUIDSTRING)_OpponentLeft, (GUIDSTRING)_OpponentRight)`

### Example(s)

```
IF
EnterCombatFailed(_Switch, _Player)
AND
DB_SteelWatchFoundry_DeadMansSwitches(_, (ITEM)_Switch, _)
AND
DB_Players(_Players)
THEN
TeleportTo(_SteelWathcFoundry_FTBHelper, _Player, "TeleportedFTBHelper", 0, 0, 0, 0, 1);
ForceTurnBasedMode((CHARACTER)_Player, 1);
```

### See Also

- [CombatEnded](CombatEnded.md)
- [EndCombat](../Calls/EndCombat.md)
- [CombatIsActive](../Queries/CombatIsActive.md)
- [IsInCombat](../Queries/IsInCombat.md)
- [CombatStarted](CombatStarted.md)
- [EnterCombat](../Calls/EnterCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EnterCombatFailed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EnterCombatFailed)
- [Source](https://docs.baldursgate3.game/index.php?title=EnterCombatFailed)
