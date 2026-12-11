
### Full Definitions

`call ClearRelation((FACTION)_Faction1, (FACTION)_Faction2)`

### Example(s)

```
PROC
PROC_SetRelationToPlayers_ClearIndivPlayerRelations((FACTION)_Faction)
AND
DB_AvatarFactions(_PlayerIndivFaction)
THEN
ClearRelation(_Faction, _PlayerIndivFaction);
ClearRelation(_PlayerIndivFaction, _Faction);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.__PROC)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ClearRelation)
