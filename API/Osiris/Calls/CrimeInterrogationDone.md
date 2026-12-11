### Description

This call is used to **end** the interrogation step of the **reaction** that the `_Interrogator` was attempting to perform on the `_Criminals` of crime `_CrimeID`.

### Further Information

This call is only used in our pipeline to unblock characters that fail to interrogate so that their reaction can move on.

### Full Definitions

`call CrimeInterrogationDone((INTEGER)_CrimeID, (CHARACTER)_Interrogator, (INTEGER)_FoundEvidence, (CHARACTER)_Criminal1, (CHARACTER)_Criminal2, (CHARACTER)_Criminal3, (CHARACTER)_Criminal4)`

### Example(s)

```
PROC
PROC_CrimeCheckInterrogationDialog((STRING)_RegionID,(INTEGER)_ID,(CHARACTER)_Interrogator,(CHARACTER)_Criminal1,(CHARACTER)_Criminal2,(CHARACTER)_Criminal3,(CHARACTER)_Criminal4,(DIALOGRESOURCE)_Dialog)
AND
NOT DB_Crime_InterrogationStarted(_ID,_Interrogator)
AND
IsTagged(_Interrogator,(TAG)KID_ee978587-6c68-4186-9bfc-3b3cc719a835,1)
THEN
DB_Crime_InterrogationStarted(_ID,_Interrogator);
CrimeInterrogationDone(_ID,_Interrogator,1,_Criminal1,_Criminal2,_Criminal3,_Criminal4);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeInterrogationDone)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeInterrogationDone)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeInterrogationDone)
