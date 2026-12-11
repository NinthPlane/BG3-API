
### Full Definitions

`query SysStatus((STRING)_GoalTitle, [out](INTEGER)_Status)`

### Example(s)

```
PROC
PROC_ApplySavegamePatches()
AND
QRY_BG3_SaveGameIsOlderThan("Release Patch 4")
AND
NOT SysStatus("Act2_GLO_ShadowCurse", 2)
AND
DB_PartyMembers(_Character)
AND
DB_CustomDefeatedState(_Character, "SCL_Shadowcurse")
AND
DB_SCL_ShadowCurse_UndeadStatuses(_Status)
THEN
NOT DB_CustomDefeatedState(_Character, "SCL_Shadowcurse");
RemoveStatus(_Character, _Status);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.BG3_Act2_SavegamePatches)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SysStatus)
