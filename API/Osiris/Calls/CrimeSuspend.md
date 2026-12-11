### Description

This call can be used to **suspend** a disturbance of `_CrimeID`. While **suspended**, anything related to the crime is put on hold.

### Further Information

You would only consider suspending a crime if you want to put the resolution on hold and delay it until later. A classic example of this is **calling guards for help**. A character reacts to a disturbance, calls a guard (which is a separate disturbance) and the initial disturbance is **suspended while the guard moves to the caller**.

When the guard arrives, the **original disturbance is resumed**. Since the guard has **higher reaction priority** than the caller, the guard can now confront the criminal for the disturbance.

### Full Definitions

`call CrimeSuspend((INTEGER)_CrimeID)`

### Example(s)

```
PROC
PROC_CRIME_Guards_CallFoundGuard((CHARACTER)_Caller,(INTEGER)_CrimeID,(STRING)_Action)
AND
DB_CRIME_Guards_Called(_CrimeID,_InterrogationCrimeID,_Caller,_Guard,_Criminal,_InterrogationType,_Region,_X,_Y,_Z)
AND
NOT QRY_CRIME_Guards_InvestigationRelocationPos(_Guard, _Caller)
THEN
PROC_ClearStoryMove(_Guard);
PROC_CancelDisappearOutOfSight(_Guard);
CrimeSuspend(_CrimeID);
PROC_CRIME_Guards_CallActivateGuard(_Caller,_CrimeID,_Guard);
```

### See Also

- [CrimeIsSuspended](../Queries/CrimeIsSuspended.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeSuspend)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeSuspend)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeSuspend)
