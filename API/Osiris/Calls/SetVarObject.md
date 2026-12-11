### Description

Sets the value of the behaviourscript variable `%<_VarName>` to `_Object`, if the variable exists and is of the right type.

### Further Information

- The variable has to be global. The `_VarName` does not include the prefix % that is used for global variables in behaviourscript. E.g. a variable that is called *%Variable* in behaviourscript would simply be **Variable** for the purposes of this call.

### Full Definitions

`call SetVarObject((GUIDSTRING)_Source, (STRING)_VarName, (GUIDSTRING)_Object)`

### Example(s)

```
IF
EntityEvent((ITEM)_Plaque, "StoryReveal")
AND
DB_CentralSquare_Plaques(_Plaque)
AND
DB_CentralSquare_Plaques(_OtherPlaque)
AND
_OtherPlaque != _Plaque
THEN
SetVarObject(_OtherPlaque, "RevealOnlyInTrigger", _CentralSquare_HackForPerception);
```

### See Also

- [ClearVarObject](ClearVarObject.md)
- [SetVarInteger](SetVarInteger.md)
- [SetVarFloat](SetVarFloat.md)
- [SetVarString](SetVarString.md)
- [SetVarFixedString](SetVarFixedString.md)
- [SetVarFloat3](SetVarFloat3.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetVarObject)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetVarObject)
- [Source](https://docs.baldursgate3.game/index.php?title=SetVarObject)
