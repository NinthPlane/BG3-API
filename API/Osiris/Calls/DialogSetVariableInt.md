
### Full Definitions

`call DialogSetVariableInt((DIALOGRESOURCE)_Dialog, (STRING)_Variable, (INTEGER)_Value)`

### Example(s)

```
IF
TemplateUseFinished(_Player, (ITEMROOT)Quest_BasiliskGate_Florrick_ExecutionNotice_435685c4-f7ec-4720-8d3c-c297b75267ea, _Item, 1)
AND
NOT DB_Is_InCombat(_Player, _)
AND
DB_LOW_BasiliskGate_FlorrickExecution_CountDownDays(_Days)
THEN
DialogSetVariableInt((DIALOGRESOURCE)LOW_BasiliskGate_FlorrickExecutionNoticeAD_094d7e48-7c6d-02e4-f289-aa326250beaa,"LOW_BasiliskGate_FlorrickExecutionCountdownDays_55b150cf-4040-e2b3-89e4-ba2737fbbe01",_Days);
PROC_TryStartAD((DIALOGRESOURCE)LOW_BasiliskGate_FlorrickExecutionNoticeAD_094d7e48-7c6d-02e4-f289-aa326250beaa, _Item, _Player);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3b_LOW_BasiliskGate)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogSetVariableInt)
