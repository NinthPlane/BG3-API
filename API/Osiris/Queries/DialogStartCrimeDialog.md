
### Full Definitions

`query DialogStartCrimeDialog((INTEGER)_CrimeID, (DIALOGRESOURCE)_Dialog, (GUIDSTRING)_NPC, (GUIDSTRING)_Criminal1, (GUIDSTRING)_Criminal2, (GUIDSTRING)_Criminal3, (GUIDSTRING)_Criminal4, [out](INTEGER)_Success, [out](INTEGER)_DialogInstance)`

### Example(s)

```
PROC
PROC_StartCrimeDialog((INTEGER)_CrimeID,(DIALOGRESOURCE)_CrimeDialog,1,(CHARACTER)_NPC,(CHARACTER)_Criminal,(CHARACTER)_Criminal2,(CHARACTER)_Criminal3,(CHARACTER)_Criminal4)
AND
DialogStartCrimeDialog(_CrimeID,_CrimeDialog,_NPC,_Criminal,NULL_00000000-0000-0000-0000-000000000000,NULL_00000000-0000-0000-0000-000000000000,NULL_00000000-0000-0000-0000-000000000000,_Success,_DialogID)
THEN
PROC_CrimeWarning_TryAddExtraCriminals(_Criminal2, _CrimeDialog, _DialogID, _CrimeID);
PROC_CrimeWarning_TryAddExtraCriminals(_Criminal3, _CrimeDialog, _DialogID, _CrimeID);
PROC_CrimeWarning_TryAddExtraCriminals(_Criminal4, _CrimeDialog, _DialogID, _CrimeID);
PROC_StartDialog_PreDialogStarted(_CrimeDialog,_Success,_DialogID, _NPC, _Criminal, NULL_00000000-0000-0000-0000-000000000000, NULL_00000000-0000-0000-0000-000000000000, NULL_00000000-0000-0000-0000-000000000000, NULL_00000000-0000-0000-0000-000000000000);
PROC_CrimeDialogSetupFlags(_CrimeID,_NPC,_Criminal,_Criminal2,_Criminal3,_Criminal4,_CrimeDialog);
DB_CheckInterrupt(_CrimeID,_NPC);
DB_CrimeWarner(_CrimeID,_NPC,_CrimeDialog,_DialogID);
PROC_HandleCrimeDialog(_NPC,_Criminal,_Criminal2,_Criminal3,_Criminal4,_CrimeDialog,_Success,1);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared._CRIME_CrimeTriggers)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogStartCrimeDialog)
