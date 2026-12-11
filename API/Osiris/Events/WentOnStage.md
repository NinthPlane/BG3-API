### Description

Use this to check if `_Object` has been put on stage or not.

- `_IsOnStageNow`:
  - 0: `_Object` is not on stage
  - 1: `_Object` is on stage.

### Full Definitions

`event WentOnStage((GUIDSTRING)_Object, (INTEGER)_IsOnStageNow)`

### Example(s)

```
IF
WentOnStage((CHARACTER)_CaravanMember, 0)
AND
DB_SCL_Drider_CaravanGroup(_CaravanMember, _)
AND
GetFlag(_Event_RunsAwayFromCaravan, _CaravanMember, 1)
THEN
PROC_SCL_Drider_RemoveFromCaravanGroup(_CaravanMember);
```

### See Also

- [IsOnStage](../Queries/IsOnStage.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+WentOnStage)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=WentOnStage)
- [Source](https://docs.baldursgate3.game/index.php?title=WentOnStage)
