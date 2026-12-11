
### Full Definitions

`query SysIsActive((STRING)_GoalTitle)`

### Example(s)

```
PROC
PROC_ApplySavegamePatches()
AND
QRY_BG3_SaveGameIsOlderThan(4,0,7,0)
AND
DB_GlobalFlag((FLAG)LOW_VoloFate_State_VoloArrivedInBG_5faacb8c-836d-4626-bb7d-418c643e494d)
AND
SysIsActive("Act1_GOB_VoloBallad")
THEN
SysCompleteGoal("Act1_GOB_VoloBallad");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.BG3_Act3b_SavegamePatches)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SysIsActive)
