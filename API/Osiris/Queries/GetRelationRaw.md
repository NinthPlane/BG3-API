### Description

Returns `_Relation` between `_SourceFaction` and `_TargetFaction`.

**Return Values:**

- `_Relation` - integer value that can be:
  - **0**: \_SourceFaction & \_TargetFaction are **Enemies**
  - **50**: \_SourceFaction & \_TargetFaction are **Neutral**
  - **51**: \_SourceFaction & \_TargetFaction are **Persistent Neutral**
  - **100**: \_SourceFaction & \_TargetFaction are **Allied**

### Further Information

- The only difference between this call and [GetRelation](GetRelation.md) is that this call returns 50 for `Neutral` and 51 for `Persistent Neutral` factions and `GetRelation` returns 50 for both types.

### Full Definitions

`query GetRelationRaw((FACTION)_SourceFaction, (FACTION)_TargetFaction, [out](INTEGER)_Relation)`

### Example(s)

```
IF
EntityEvent((CHARACTER)_Witness,_GuardIterator)
AND
DB_CRIME_GuardKillerCombatWitness(_Killer,_Guard,_GuardFaction,_Region,_Pool,_GuardIterator)
AND
_Witness != NULL_00000000-0000-0000-0000-000000000000
AND
NOT DB_Defeated(_Witness)
AND
GetFaction(_Witness,_WitnessFaction)
AND
GetRelationRaw(_WitnessFaction,_GuardFaction,_Relation)
AND
// Neutral or better
_Relation >= 50
AND
// But not persistently neutral
_Relation != 51
AND
IsPartyMember(_Witness,1,0)
AND
IsSummon(_Witness,0)
AND
QRY_CRIME_Guards_ValidGuardKillerWitnessTag(_Witness)
AND
NOT QRY_CRIME_Guards_GuardKillerExcludeWitness(_Witness)
AND
CanSee(_Witness,_Guard,1)
THEN
PROC_CRIME_GuardKillerSpotted_MaybeAD(_Witness,_Killer,_Guard);
PROC_CRIME_GuardKiller_Noticed(_Witness,_Killer,_Guard,_Region,_Pool);
```

### See Also

- [SetRelation](../Calls/SetRelation.md)
- [GetRelation](GetRelation.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetRelationRaw)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetRelationRaw)
- [Source](https://docs.baldursgate3.game/index.php?title=GetRelationRaw)
