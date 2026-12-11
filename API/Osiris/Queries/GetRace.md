### Description

Returns the current race of the character.

Parameters:

- `_Character` = the character you’re checking
- `_CanPolymorphOverride` = Whether to get the value from true shape or current shape. Check [GetGender](GetGender.md) for more info (despite different of the parameter)
- `_Race` = the return value in string form. Values can be found in UUID Table *Races*

### Further Information

You may wish to actually check racial TAGs instead.

### Full Definitions

`query GetRace((CHARACTER)_Player, (INTEGER)_CanPolymorphOverride, [out](STRING)_Race)`

### Example(s)

```
IF
DB_ReportKiller_HostileToTarget(_Player, _Victim, _CombatID)
AND
DB_WitnessKiller(_Witness, _Victim)
AND
DB_Sees(_Witness, _Player)
AND
GetRace(_Player, 1, _Race)
AND
GetGender(_Player, 1, _Gender)
THEN
DB_WitnessKiller_SawAsShape(_Witness, _Player, _Race, _Gender, _Victim, _CombatID);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetRace)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetRace)
- [Source](https://docs.baldursgate3.game/index.php?title=GetRace)
