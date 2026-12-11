### Description

Returns whether all/any (`LQUANT.All / LQUANT.ANY`) entities with `_Faction` and all of its child factions available in the current level (\*) are tagged with `_Tag.`

- locals in the current level or globals in any level including the current one

**Return Values:**

- **Success/Failure**: Default return value.
- `_Bool`: **0** if the condition is not satisfied, **1** otherwise

### Full Definitions

`query FactionIsTagged((FACTION)_Faction, (LQUANT)_HowMany, (TAG)_Tag, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_FactionTagging_CheckTagSet((STRING)_Level,(FACTION)_Faction,(TAG)_Tag,(STRING)_Reason)
AND
DB_Factiontagging_InternalTrackingLevelFactionTag(_Level,_Faction,_Tag)
AND
FactionIsTagged(_Faction,LQUANT.ALL,_Tag,_Success)
THEN
PROC_FactionTagging_HandleTaggedResult(_Level,_Faction,_Tag,_Reason,_Success);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FactionIsTagged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=FactionIsTagged)
- [Source](https://docs.baldursgate3.game/index.php?title=FactionIsTagged)
