### Description

Sets the value of the variable `%<_VarName>` to {`_X`;`_Y`;`_Z`}, if the variable exists and is of the FLOAT3 type.

### Further Information

- The variable has to be global. The `_VarName` does not include the prefix % that is used for global variables in behaviourscript. E.g. a variable that is called `%Variable` in behaviourscript would simply be `Variable` for the purposes of this call.

### Full Definitions

`call SetVarFloat3((GUIDSTRING)_Target, (STRING)_VarName, (REAL)_X, (REAL)_Y, (REAL)_Z)`

### Example(s)

```
PROC
PROC_CRIME_SetInvestigationVars((INTEGER)_CrimeID,(CHARACTER)_Investigator)
AND
DB_CRIME_CrimeInvestigationPos(_CrimeID,_X,_Y,_Z)
THEN
SetVarInteger(_Investigator,"bool_RunToInvestigationScene",1);
SetVarFloat3(_Investigator,"CrimePos",_X,_Y,_Z);
```

### See Also

- [SetVarObject](SetVarObject.md)
- [ClearVarObject](ClearVarObject.md)
- [SetVarInteger](SetVarInteger.md)
- [SetVarFloat](SetVarFloat.md)
- [SetVarString](SetVarString.md)
- [SetVarFixedString](SetVarFixedString.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetVarFloat3)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetVarFloat3)
- [Source](https://docs.baldursgate3.game/index.php?title=SetVarFloat3)
