### Description

`RemoveStatusesWithType` will remove every status in any table of `_StatusType` from the `_Target` by the `_Cause`.

- `_Target` can be a `CHARACTER` or `ITEM`.
- `_StatusType` is the name of the `StatusData` table in the stats editor, without the prefix. Check the Further Information section to check the available names.
- `_Cause` specifies the object, either a `CHARACTER` or `ITEM`, that the game should consider as the cause of this status removal. This is mainly useful for scripted skill applications where you want `_Target` to react as if `_Cause` removed this status.
  - You can pass `NULL_00000000-0000-0000-0000-000000000000` if there is no specific cause.

### Further Information

Right now, the current status data tables you can use for `_StatusType` parameter are:

- BOOST
- HEAL
- FEAR
- POLYMORPHED
- KNOCKED\_DOWN
- INCAPACITATED
- INVISIBLE
- DEACTIVATED
- EFFECT
- SNEAKING
- DOWNED

Executing this call will remove any status applied to that character that is inside any table with that suffix, whatever the mod is storing the table.

You can get the type of a status through Osiris using [GetStatusType](../Queries/GetStatusType.md).

### Full Definitions

`call RemoveStatusesWithType((GUIDSTRING)_Target, (STRING)_StatusType, (GUIDSTRING)_Cause)`

### Example(s)

```
PROC
PROC_DrunkGoblin_RemoveHarmfulStatusesFromPlayers((GUIDSTRING)_CombatId)
AND
DB_Players(_Player)
AND
DB_Was_InCombat(_Player, _CombatId)
THEN
RemoveSurfaceLayer(_Player,"Ground",2.0);
RemoveSurfaceLayer(_Player,"Cloud",2.0);
RemoveHarmfulStatuses(_Player);
RemoveStatus(_Player, "BLEEDING");
RemoveStatus(_Player, "BURNING");
RemoveStatusesWithType(_Player, "DOWNED", NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [ApplyStatus](ApplyStatus.md)
- [RemoveStatusesWithGroup](RemoveStatusesWithGroup.md)
- [GetStatusType](../Queries/GetStatusType.md)
- [HasActiveStatus](../Queries/HasActiveStatus.md)
- [RemoveHarmfulStatuses](RemoveHarmfulStatuses.md)
- [StatusAttempt](../Events/StatusAttempt.md)
- [StatusAttemptFailed](../Events/StatusAttemptFailed.md)
- [StatusApplied](../Events/StatusApplied.md)
- [StatusRemoved](../Events/StatusRemoved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveStatusesWithType)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveStatusesWithType)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveStatusesWithType)
