
### Full Definitions

`call SysClear((STRING)_Predicate, (INTEGER)_Arity)`

### Example(s)

```
IF
LevelLoaded("INT_Main_A")
THEN
GoalCompleted;
EXITSECTION
PROC_SpotPlayers_CleanupSpotting("SCL_ScoutHarpers_WaitingAtShadowsEncounter");
PROC_SpotPlayers_CleanupSpotting("SCL_HarperScouts_LookForPlayer");
PROC_SceneOver("SCL_HarperScouts_PreShadowsEncounter");
PROC_SCL_HarperScouts_StopAllForceUpdate();
SysClear("DB_SCL_HarperScouts_ShadowCreatures", 1);
SysClear("DB_SCL_HarperScouts_Scouts", 1);
SysClear("DB_SCL_HarperScouts_EndQuestTeleports", 2);
SysClear("DB_SCL_HarperScouts_AllScouts", 1);
SysClear("DB_SCL_HarperScouts_AfterCombatDialogues", 2);
SysClear("DB_SCL_HarperScouts_BridgeDialogues", 4);
SysClear("DB_SCL_HarperScouts_WarningTriggers", 4);
NOT DB_SCL_HarperScouts_ReturnLassandraToRitualFlags((FLAG)SCL_Drider_State_HarpersBackAtInn_9e0b8ee1-ccf7-4645-92da-4ec8be45508e);
ENDEXITSECTION
ParentTargetEdge "Act2"
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act2_SCL_HarperScouts)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SysClear)
