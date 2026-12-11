### Description

Sets the value of the behaviourscript variable `%<_VarName>` to `_VarValue`, if the variable exists and is of the FLOAT type.

### Further Information

- The variable has to be global. The **`_VarName`** does not include the prefix % that is used for global variables in behaviourscript. E.g. a variable that is called *%Variable* in behaviourscript would simply be **Variable** for the purposes of this call.

### Full Definitions

`call SetVarFloat((GUIDSTRING)_Target, (STRING)_VarName, (REAL)_VarValue)`

### See Also

- [SetVarObject](SetVarObject.md)
- [ClearVarObject](ClearVarObject.md)
- [SetVarInteger](SetVarInteger.md)
- [SetVarString](SetVarString.md)
- [SetVarFixedString](SetVarFixedString.md)
- [SetVarFloat3](SetVarFloat3.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetVarFloat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetVarFloat)
- [Source](https://docs.baldursgate3.game/index.php?title=SetVarFloat)
