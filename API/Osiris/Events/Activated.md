### Description

Event is triggered when `_Object` is activated.

### Full Definitions

`event Activated((GUIDSTRING)_Object)`

### Example(s)

```
IF
Activated((CHARACTER)_Guard)
AND
DB_CRIME_Guards_WaitForGuardActivation(_Guard,_InterrogationCrimeID)
AND
DB_CRIME_Guards_Called(_OriginalCrimeID,_InterrogationCrimeID,_Caller,_Guard,_Criminal,_InterrogationType,_Region,_X,_Y,_Z)
THEN
NOT DB_CRIME_Guards_WaitForGuardActivation(_Guard,_InterrogationCrimeID);
PROC_CRIME_Guards_CallFoundGuardDelayed(_Caller,_OriginalCrimeID,_Guard);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Activated)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Activated)
- [Source](https://docs.baldursgate3.game/index.php?title=Activated)
