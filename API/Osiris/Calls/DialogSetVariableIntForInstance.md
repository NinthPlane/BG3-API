
### Full Definitions

`call DialogSetVariableIntForInstance((INTEGER)_InstanceID, (STRING)_Variable, (INTEGER)_Value)`

### Example(s)

```
PROC
PROC_SetDialogGoldCheckAmount((DIALOGRESOURCE)_Dialog, (INTEGER)_Instance)
AND
DB_DialogMoneyTransfer((INTEGER)_Index,(DIALOGRESOURCE)_Dialog,(INTEGER)_Amount,(INTEGER)_CheckSpeakerIndex,(INTEGER)_TargetDBIndex)
AND
DB_DialogNPCs(_Instance,_NPC,1)
AND
DB_DialogMoneyTransfer_ForInstanceWaitingForStart(_Index,_Dialog,_NPC)
AND
DB_FirstGoal_MoneyDialogVar(_Index,_MoneyVarName)
AND
DB_FirstGoal_CheckPocketGoldSpeakerVar(_Index,_SpeakerVarName)
THEN
NOT DB_DialogMoneyTransfer_ForInstance(_Index,_Dialog,_NPC);
DB_DialogMoneyTransfer_InstanceData(_Instance,_Index,_Amount,_CheckSpeakerIndex,_TargetDBIndex);
DialogSetVariableIntForInstance(_Instance,_MoneyVarName,_Amount);
DialogSetVariableIntForInstance(_Instance,_SpeakerVarName,_CheckSpeakerIndex);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.__AAA_FirstGoal)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogSetVariableIntForInstance)
