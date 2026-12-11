### Description

Clears the value of the behaviourscript variable `%<_VarName>`, if the variable exists and is of the right type (i.e. TRIGGER, CHARACTER or ITEM).

### Further Information

- This is not equivalent to setting `_VarName` to NULL with [SetVarObject](SetVarObject.md). If a variable is set to NULL rather than cleared, *IsEqual(%Variable, null)* will evaluate to false for it.
- The variable has to be global. The `_VarName` does not include the prefix % that is used for global variables in behaviourscript. E.g. a variable that is called `%Variable` in behaviourscript would simply be `Variable` for the purposes of this call.

### Full Definitions

`call ClearVarObject((GUIDSTRING)_Source, (STRING)_VarName)`

### Example(s)

```
IF
FlagCleared((FLAG)_State_ShowGaleDouble, _, _)
THEN
ClearVarObject(_Player_Gale, "GaleDoubleBehaviourTrigger");
```

### See Also

- [SetVarObject](SetVarObject.md)
- [SetVarInteger](SetVarInteger.md)
- [SetVarFloat](SetVarFloat.md)
- [SetVarString](SetVarString.md)
- [SetVarFixedString](SetVarFixedString.md)
- [SetVarFloat3](SetVarFloat3.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ClearVarObject)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ClearVarObject)
- [Source](https://docs.baldursgate3.game/index.php?title=ClearVarObject)
