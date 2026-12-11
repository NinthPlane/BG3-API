### Description

Returns the `_UUID` of the variable `_VarName` of `_Source`, if it is a character, item, or trigger.

### Full Definitions

`query GetVarObject((GUIDSTRING)_Source, (STRING)_VarName, [out](GUIDSTRING)_UUID)`

### Example(s)

```
PROC
PROC_CRIME_Guards_Call((INTEGER)_CrimeID,(CHARACTER)_Caller,(STRING)_Action)
AND
GetVarObject(_Caller,"Criminal1",_Criminal1)
AND
GetVarObject(_Caller,"Criminal2",_Criminal2)
AND
GetVarObject(_Caller,"Criminal3",_Criminal3)
AND
GetVarObject(_Caller,"Criminal4",_Criminal4)
THEN
PROC_CRIME_Guards_FindGuardToCall(_Caller,_CrimeID,(CHARACTER)_Criminal1,_Action);
PROC_CRIME_Guards_FindGuardToCall(_Caller,_CrimeID,(CHARACTER)_Criminal2,_Action);
PROC_CRIME_Guards_FindGuardToCall(_Caller,_CrimeID,(CHARACTER)_Criminal3,_Action);
PROC_CRIME_Guards_FindGuardToCall(_Caller,_CrimeID,(CHARACTER)_Criminal4,_Action);
PROC_CRIME_Guards_CallFoundGuard(_Caller,_CrimeID,_Action);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetVarObject)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetVarObject)
- [Source](https://docs.baldursgate3.game/index.php?title=GetVarObject)
