### Description

Sets the faction relation between the two factions to hostile then attempts to make the `_Source` and `_Target` enter combat with each other.

### Further Information

- It is common to have scripted events that result in faction relation changes before entering combat, but faction relation changes are deferred, meaning that it can be common for an `EnterCombat` call to fail if it’s called in the same frame as the `_Source` and `_Target` relation has not changed yet. This is a clean way to request both actions without this conflict.

### Full Definitions

`call SetHostileAndEnterCombat((FACTION)_SourceFaction, (FACTION)_TargetFaction, (GUIDSTRING)_Source, (GUIDSTRING)_Target)`

### Example(s)

```
IF
DialogEnded(EXA_Example_PreCombatDialog_XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX, _ID)
AND
DB_DialogPlayers(_ID, _Player, 1)
AND
GetFaction(S_EXA_Example_TargetBadGuy_XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX, _TargetFaction)
AND
GetFaction(_Player, _PlayerFaction)
THEN
SetHostileAndEnterCombat(_PlayerFaction, _TargetFaction, _Player, S_EXA_Example_TargetBadGuy_XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX);
```

### See Also

- [GetFaction](../Queries/GetFaction.md)
- [SetRelation](SetRelation.md)
- [EnterCombat](EnterCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetHostileAndEnterCombat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetHostileAndEnterCombat)
- [Source](https://docs.baldursgate3.game/index.php?title=SetHostileAndEnterCombat)
