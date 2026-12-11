
### Full Definitions

`call SysCompleteGoal((STRING)_GoalTitle)`

### Example(s)

```
PROC
PROC_END_DEBUG_HighHall_Arrive((CHARACTER)_Player)
THEN
DB_END_HighHall_ArrivalUser(_Player);
PROC_TeleportPartiesTo(S_END_HighHallStartPoint_250b3364-3f6a-48dc-aef9-0c82366f352d,"END_ArrivedInHighHall");
SysCompleteGoal("Act3b_END_IllithidOptions");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3c_END_IllithidOptions)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SysCompleteGoal)
