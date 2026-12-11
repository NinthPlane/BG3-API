### Description

Query to check if `_Target` is immune to the specified `_Status`, applied by `_Cause.`

- `_Target` can be a `CHARACTER` or `ITEM`.
- `_Status` is a string from any `StatusData` table in the Stats editor.
- `_Cause` specifies the object, either a `CHARACTER` or `ITEM`, that the game should consider as the cause of this status.
- `_Bool`: 0 for false, 1, for true.

### Full Definitions

`query IsImmuneToStatus((GUIDSTRING)_Target, (STRING)_Status, (GUIDSTRING)_Cause, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_GLO_MaskedVictimPossessed((CHARACTER)_MaskedServant)
AND
IsImmuneToStatus(_MaskedServant,"HAG_MASK_CONTROLLED_NPC",NULL_00000000-0000-0000-0000-000000000000,0)
THEN
RequestPassiveRoll(_MaskedServant, _MaskedServant, "SavingThrow", "Wisdom", (DIFFICULTYCLASS)_DC_Legacy_19, 0, "HAG_MaskedServantResist");
SetEntityEventReal(_MaskedServant,"GLO_CombatWait",1.0);
```

### See Also

- [IsImmuneToFallDamage](IsImmuneToFallDamage.md)
- [IsImmuneToStatusGroup](IsImmuneToStatusGroup.md)
- [ApplyStatus](../Calls/ApplyStatus.md)
- [HasActiveStatus](HasActiveStatus.md)
- [StatusApplied](../Events/StatusApplied.md)
- [StatusRemoved](../Events/StatusRemoved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsImmuneToStatus)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsImmuneToStatus)
- [Source](https://docs.baldursgate3.game/index.php?title=IsImmuneToStatus)
