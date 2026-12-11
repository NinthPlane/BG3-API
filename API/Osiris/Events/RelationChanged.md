### Description

The event is triggered when the relation between `_SourceFaction` and `_TargetFaction` changes to `_NewRelation`. `_Permanent` is 0 when it’s a temporary change, 1 when it’s a permanent change (Keep it short and concise.

### Full Definitions

`event RelationChanged((FACTION)_SourceFaction, (FACTION)_TargetFaction, (INTEGER)_NewRelation, (INTEGER)_Permanent)`

### Example(s)

```
IF
RelationChanged((FACTION)_Hero, (FACTION)_UND_Drow, 0, 1)
AND
DB_GlobalFlag((FLAG)_DuergarCamp_State_CaveInCleared)
THEN
QuestUpdate("UND_CaveIn", "AttackedNere");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RelationChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RelationChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=RelationChanged)
