### Description

Returns the value of the variable `_VarName` of `_Source`, if it is a Float3, i.e. a set of coordinates.

### Full Definitions

`query GetVarFloat3((GUIDSTRING)_Target, (STRING)_VarName, [out](REAL)_X, [out](REAL)_Y, [out](REAL)_Z)`

### Example(s)

```
IF
OnCrimeInvestigatorSwitchedState(_CrimeID,_Investigator,_InvestigationState,"Idle")
AND
DB_CRIME_InvestigationStates(_InvestigationState)
AND
QRY_CRIME_NoImmediateInvestigationAbort(_CrimeID)
AND
GetVarFloat3(_Investigator,"CrimePos",_X,_Y,_Z)
AND
ConcatenateInteger("CRIME_InvestigationExtension_",_CrimeID,_TimerName)
AND
Random(5000,_RandVal)
AND
IntegerSum(10000,_RandVal,_Delay)
AND
CrimeGetNewID(_NewCrimeID)
THEN
PROC_CharacterRegisterCrimeWithPosition(_Investigator,"DummyInvestigation",NULL_00000000-0000-0000-0000-000000000000,_X,_Y,_Z,_Investigator,_NewCrimeID);
ObjectTimerLaunch(_Investigator,_TimerName,_Delay);
DB_CRIME_InvestigatorExtension(_Investigator,_TimerName,_NewCrimeID);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetVarFloat3)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetVarFloat3)
- [Source](https://docs.baldursgate3.game/index.php?title=GetVarFloat3)
