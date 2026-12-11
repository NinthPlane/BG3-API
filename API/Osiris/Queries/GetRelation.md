### Description

Returns `_Relation` between `_SourceFaction` and `_TargetFaction`.

**Return Values:**

- `_Relation` - integer value that can be:
  - **0**: \_SourceFaction & \_TargetFaction are **Enemies**
  - **50**: \_SourceFaction & \_TargetFaction are **Neutral** or **Persistent Neutral**
  - **100**: \_SourceFaction & \_TargetFaction are **Allied**

### Full Definitions

`query GetRelation((FACTION)_SourceFaction, (FACTION)_TargetFaction, [out](INTEGER)_Relation)`

### Example(s)

```
PROC
PROC_UND_DuergarCamp_CheckAndRemoveHostiles((CHARACTER)_Character)
AND
NOT DB_Is_InCombat(_Character,_)
AND
NOT DB_CantMove(_Character) // takes in account interactive dialogs, petrification, statuses etc
AND
GetFaction(_Character,_Faction)
AND
GetRelation(_Faction,_Hero,0)
THEN
PROC_DisappearOutOfSight(_Character,"Run",1,"UND_DuergarCamp_HostileGone");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetRelation)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetRelation)
- [Source](https://docs.baldursgate3.game/index.php?title=GetRelation)
