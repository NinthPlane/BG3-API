### Description

Sets the combat group of the `_GroupIDTarget` with `_GroupID` before attempting to start combat between `_GroupIDTarget` and `_CombatTarget`.

### Further Information

- Similar to [SetHostileAndEnterCombat](SetHostileAndEnterCombat.md), it streamlines the start of combat so deferred calls are less likely to cause issues before it attempts to start combat.
- Take note of the combat group ID behaviour mentioned in [SetCombatGroupID](SetCombatGroupID.md) and [GetCombatGroupID](../Queries/GetCombatGroupID.md).

### Full Definitions

`call SetCombatGroupAndEnterCombat((GUIDSTRING)_Target, (STRING)_GroupID, (GUIDSTRING)_Enemy)`

### Example(s)

```
IF
DialogEnded(EXA_Example_PreCombatDialog_XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX, _ID)
AND
DB_DialogPlayers(_ID, _Player, 1)
AND
DB_EXA_Example_Enemy(_Enemy)
THEN
SetCombatGroupAndEnterCombat(_Enemy, "EXA_Example_CombatCrew", _Player);
```

### See Also

- [SetHostileAndEnterCombat](SetHostileAndEnterCombat.md)
- [SetCombatGroupID](SetCombatGroupID.md)
- [GetCombatGroupID](../Queries/GetCombatGroupID.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetCombatGroupAndEnterCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetCombatGroupAndEnterCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=SetCombatGroupAndEnterCombat)
