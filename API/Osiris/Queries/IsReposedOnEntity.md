### Description

Same as [IsReposed](IsReposed.md) but also checks for whether `_Character` is reposed on a specific entity.

Parameters:

- `_Character` : The character that is being queried for reposing
  - Only entities of type `CHARACTER` make sense for this call, even if it technically accepts all `GUIDSTRING`
- `_OnEntity`: Entity that is checked for whether `_Character` is reposing on
- `_Bool`: Returned by the query - `1` for true, `0` for false

### Full Definitions

`query IsReposedOnEntity((GUIDSTRING)_Entity, (GUIDSTRING)_OnEntity, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_TransformChamber_KillSlaves((ITEM)_TransformChamber_Lever)
AND
DB_TransformChamber_Stations(_Victim, _Station, _)
AND
IsReposedOnEntity(_Victim, _Station, 1)
AND
NOT DB_PermaDefeated(_Victim)
AND
HasActiveStatus(_Victim, "SAPPED", 1)
THEN
PROC_StopLoopEffect(_Victim, "BrainDrain");
Die(_Victim, DEATHTYPE.Psychic, NULL_00000000-0000-0000-0000-000000000000, 1, 0);
```

### See Also

- [ReposeAdded](../Events/ReposeAdded.md)
- [ReposeRemoved](../Events/ReposeRemoved.md)
- [EndRepose](../Calls/EndRepose.md)
- [IsReposed](IsReposed.md)
- [IsReposedSitting](IsReposedSitting.md)
- [IsReposedLying](IsReposedLying.md)
- [IsReposedConstrained](IsReposedConstrained.md)
- [IsReposedStanding](IsReposedStanding.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsReposedOnEntity)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsReposedOnEntity)
- [Source](https://docs.baldursgate3.game/index.php?title=IsReposedOnEntity)
