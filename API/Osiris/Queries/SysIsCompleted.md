
### Full Definitions

`query SysIsCompleted((STRING)_GoalTitle)`

### Example(s)

```
PROC
PROC_ApplySavegamePatchInLevel("BGO_Main_A", "GUS-310870")
AND
DB_GlobalFlag(WYR_Circus_State_Gone_151fd307-4cb8-44ba-8998-40e1d748b707)
AND
SysIsCompleted("Act3_WYR_Circus")
AND
DB_WYR_Circus_Workers(_NPC)
AND
NOT DB_PermaDefeatedOrOffstage(_NPC)
AND
QRY_OnlyOnce("Patch_GUS-310870_OnlyOnce")
THEN
SysActivateGoal("Act3_WYR_Circus");
PROC_WYR_Circus_MakeCircusDisappear();
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.BG3_Act3_SavegamePatches)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SysIsCompleted)
