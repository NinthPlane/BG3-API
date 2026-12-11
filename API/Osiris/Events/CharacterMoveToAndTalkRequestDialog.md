
### Full Definitions

`event CharacterMoveToAndTalkRequestDialog((CHARACTER)_Character, (GUIDSTRING)_Target, (DIALOGRESOURCE)_Dialog, (STRING)_MoveID)`

### Example(s)

```
IF
CharacterMoveToAndTalkRequestDialog(S_PLA_ConflictedFlind_Boss_34464430-fed8-4f50-86d5-bd35846920a0,(CHARACTER)_Target,(DIALOGRESOURCE)_Dialog,(STRING)_MoveID)
AND
DB_PLA_ConflictedFlind_MovingToPlayer(_Target, _MoveID)
AND
NOT DB_PLA_ConflictedFlind_FlindDialogStarted(_Dialog)
THEN
PROC_PLA_ConflictedFlind_StartFlindDialog(_Target);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Gustav.Act1_PLA_ConflictedFlind)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterMoveToAndTalkRequestDialog)
