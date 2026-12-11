### Description

Query to check if `_Target` is immune to the specified `_StatusGroup`, applied by `_Cause.`

- `_Target` can be a `CHARACTER` or `ITEM`.
- `_StatusGroup` is a status group set in any `StatusData` table.
- `_Cause` specifies the object, either a `CHARACTER` or `ITEM`, that the game should consider as the cause of this status. This is mainly useful for scripted skill applications where you want `_Target` to react as if `_Cause` removed this status.
- `_Bool`: 0 for false, 1 for true.

### Full Definitions

`query IsImmuneToStatusGroup((GUIDSTRING)_Target, (STRING)_StatusGroup, (GUIDSTRING)_Cause, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_GithChokepoint_DoFrightenedSavingThrow((CHARACTER)_Player)
AND
_Player != _Player_Laezel
AND
IsTagged(_Player, (TAG)_REALLY_GITHYANKI, _IsGithyanki)
AND
DB_Players(_AnyPlayerSource)
AND
IsImmuneToStatusGroup(_Player, "SG_Frightened", _AnyPlayerSource, 0)
AND
QRY_OnlyOnce("GithChokepoint_FrightenedCheck")
THEN
RequestPassiveRoll(_Player, _DragonShadow, "SavingThrow", "Wisdom", (DIFFICULTYCLASS)_DC_Legacy_15, _IsGithyanki, "GithChokepoint_FrightenedSV");
```

### See Also

- [IsImmuneToFallDamage](IsImmuneToFallDamage.md)
- [IsImmuneToStatus](IsImmuneToStatus.md)
- [ApplyStatus](../Calls/ApplyStatus.md)
- [HasActiveStatus](HasActiveStatus.md)
- [StatusApplied](../Events/StatusApplied.md)
- [StatusRemoved](../Events/StatusRemoved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsImmuneToStatusGroup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsImmuneToStatusGroup)
- [Source](https://docs.baldursgate3.game/index.php?title=IsImmuneToStatusGroup)
