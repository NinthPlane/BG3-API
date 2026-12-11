### Description

Sets the value of the behaviour script variable `%<_VarName>` to `_VarValue`, if the variable exists and is of the STRING type.

### Further Information

- The variable has to be global. The `_VarName` does not include the prefix % that is used for global variables in behaviourscript. E.g. a variable that is called `%Variable` in behaviourscript would simply be `Variable` for the purposes of this call.

### Full Definitions

`call SetVarString((GUIDSTRING)_Target, (STRING)_VarName, (STRING)_VarValue)`

### Example(s)

```
PROC
PROC_CRIME_Guards_CallFoundGuard((CHARACTER)_Caller,(INTEGER)_CrimeID,(STRING)_Action)
AND
NOT DB_CRIME_Guards_Called(_CrimeID,_,_Caller,_,_,_,_,_,_,_)
AND
NOT DB_CRIME_Guards_SpawnGuards_WaitForSpawn(_Caller,_CrimeID,_,_,_,_,_,_)
THEN
SetVarString(_Caller, "GuardSummonFailedReaction", _Action);
SetEntityEvent(_Caller, "CRIME_CallGuardsFailed",1);
```

### See Also

- [SetVarObject](SetVarObject.md)
- [ClearVarObject](ClearVarObject.md)
- [SetVarInteger](SetVarInteger.md)
- [SetVarFloat](SetVarFloat.md)
- [SetVarFixedString](SetVarFixedString.md)
- [SetVarFloat3](SetVarFloat3.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetVarString)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetVarString)
- [Source](https://docs.baldursgate3.game/index.php?title=SetVarString)
