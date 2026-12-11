### Description

Returns the `_ParentNumber` parent faction of `_Target`, as defined in the faction editor. `_ParentNumber` is one-based.

- **Success/Failure**: Silently fails if there is no `_ParentNumber` parent faction of `_Faction`.
- `_ParentFaction`: the `_ParentNumber` parent faction of `_Faction`.

### Full Definitions

`query FactionGetParentFaction((FACTION)_Faction, (INTEGER)_ParentNumber, [out](FACTION)_ParentFaction)`

### Example(s)

```
IF
RelationChanged((FACTION)_FatherCarrion, _Faction, 0, 0)
AND
FactionGetParentFaction(_Faction, 1, (FACTION)_Hero)
THEN
PROC_SetRelationMutual((FACTION)_FatherCarrion, _Faction, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FactionGetParentFaction)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=FactionGetParentFaction)
- [Source](https://docs.baldursgate3.game/index.php?title=FactionGetParentFaction)
