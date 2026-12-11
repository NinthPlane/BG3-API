### Description

Returns individual `_Relation` between `_Entity` and `_Faction` (after it was changed via [SetIndividualRelation](../Calls/SetIndividualRelation.md)).

**Return Values:**

- `_Relation` - integer value that can be:
  - **0**: \_SourceFaction & \_TargetFaction are **Enemies**
  - **50**: \_SourceFaction & \_TargetFaction are **Neutral** or **Persistent Neutral**
  - **100**: \_SourceFaction & \_TargetFaction are **Allied**

### Full Definitions

`query GetIndividualRelation((GUIDSTRING)_Entity, (FACTION)_Faction, [out](INTEGER)_Relation)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetIndividualRelation)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetIndividualRelation)
- [Source](https://docs.baldursgate3.game/index.php?title=GetIndividualRelation)
