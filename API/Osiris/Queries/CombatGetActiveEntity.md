### Description

Return the the first **active** (not destroyed/dead) entity (**Item** or **Character**) in combat with ID `_CombatGuid`.

### Full Definitions

`query CombatGetActiveEntity((GUIDSTRING)_CombatGuid, [out](GUIDSTRING)_CurrentEntity)`

### Example(s)

```
IF
DB_TakingIsobel_MainRoomCombatDialog(_Dialog)
AND
DB_TakingIsobel_MainRoomCombat(_CombatID)
AND
CombatGetActiveEntity(_CombatID, _Entity)
AND
NOT DB_PartyMembers((CHARACTER)_Entity)
THEN
SetEntityEventReal(_Entity, "GLO_CombatWait", 30.0, 1); //Needs to match duration of dialogue.
DB_TakingIsobel_MainRoomCombat_Paused(_Entity);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CombatGetActiveEntity)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CombatGetActiveEntity)
- [Source](https://docs.baldursgate3.game/index.php?title=CombatGetActiveEntity)
