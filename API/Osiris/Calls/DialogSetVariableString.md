
### Full Definitions

`call DialogSetVariableString((DIALOGRESOURCE)_Dialog, (STRING)_Variable, (STRING)_Value)`

### Example(s)

```
PROC
PROC_SetDialogItemTemplateCheckAmount((DIALOGRESOURCE)_Dialog)
AND
DB_HasItemTemplateScriptFlag((INTEGER)_TemplateVarIndex, (DIALOGRESOURCE)_Dialog, (GUIDSTRING)_ItemTemplate, (INTEGER)_SpeakerIndex, (INTEGER)_Amount, (INTEGER)_MoveAndReport)
AND
DB_FirstGoal_HasItemTemplate_TemplateVar(_TemplateVarIndex, _TemplateVarName)
AND
DB_FirstGoal_HasItemTemplate_SpeakerVar(_TemplateVarIndex, _SpeakerVarName)
AND
DB_FirstGoal_HasItemTemplate_AmountVar(_TemplateVarIndex, _AmountVarName)
AND
DB_FirstGoal_HasItemTemplate_MoveAndReportVar(_TemplateVarIndex, _MoveAndReportVarName)
AND
GUIDToString(_ItemTemplate,_ItemTemplateStr)
THEN
DialogSetVariableString(_Dialog, _TemplateVarName, _ItemTemplateStr);
DialogSetVariableInt(_Dialog, _SpeakerVarName, _SpeakerIndex);
DialogSetVariableInt(_Dialog, _AmountVarName, _Amount);
DialogSetVariableInt(_Dialog, _MoveAndReportVarName, _MoveAndReport);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.__AAA_FirstGoal)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogSetVariableString)
