
### Full Definitions

`query QuestUpdateExists((STRING)_QuestID, (STRING)_StateID, [out](INTEGER)_Result)`

### Example(s)

```
PROC
PROC_WYR_OpenHand_FinishEvaluation()
AND
DB_Players(_Player)
AND
DB_WYR_OpenHand_DaggerObjectiveDatabase_CurrentObjective(_Objective, _Step, _)
AND
QuestUpdateExists("WYR_OpenHandMurder", _Step, 1)
AND
QRY_OnlyOnce("WYR_OpenHandMurder_ValeriaDagger_FinishEvaluation")
AND
DB_WYR_OpenHand_DaggerObjectiveDatabase_Steps(_Objective, _StepToTrigger)
THEN
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase_Steps(_Objective, _StepToTrigger);
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase("WYR_OpenHandMurder_InvestigateCrimeScene", "DaggerFound", 1);
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase("WYR_OpenHandMurder_InvestigateCrimeScene", "DolorIsKiller", 1);
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase("WYR_OpenHandMurder_InvestigateCrimeScene", "DolorKillerNotBrilgor", 1);
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase("WYR_OpenHandMurder_InvestigateCrimeScene", "EnterCaves", 1);
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase("WYR_OpenHandMurder_Key", "FindKeyOrigin", 2);
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase("WYR_OpenHandMurder_Key", "DaggerFoundAfterKey", 2);
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase("WYR_OpenHandMurder_Flophouse", "FollowTheKeyBecauseKey", 3);
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase("WYR_OpenHandMurder_Flophouse", "FollowTheKeyBecauseFlophouse", 3);
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase("WYR_OpenHandMurder_Flophouse", "FollowTheKeyBecauseDoppelganger", 3);
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase("WYR_OpenHandMurder_Flophouse", "FollowTheKeyBecauseAlradyEnterLair", 3);
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase_Steps("WYR_OpenHandMurder_InvestigateCrimeScene", "TalkedValeria_OnlyDagger");
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase_Steps("WYR_OpenHandMurder_Key", "TalkedValeriaDagger_KeyFound");
NOT DB_WYR_OpenHand_DaggerObjectiveDatabase_Steps("WYR_OpenHandMurder_Flophouse", "TalkerValeriaDagger_Flophouse");
QuestUpdate(_Player, "WYR_OpenHandMurder", _StepToTrigger);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3_WYR_SerialKiller_OpenHand)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestUpdateExists)
