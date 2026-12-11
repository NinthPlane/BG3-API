### Description

Returns the parameter at the specified `_Number` position in ReCon Text Event as an Integer.

`oe TextEvent Parameter1 Parameter2`

### Further Information

If the parameter at the `_Number` position is not a number, the query returns the Integer 0.

### Full Definitions

`query GetTextEventParamInteger((INTEGER)_Number, [out](INTEGER)_Value)`

### Example(s)

```
IF
TextEvent("COL_TeleportPlayer")
AND
GetTextEventParamInteger(1, _Num)
THEN
PROC_TeleportPartiesToColony(_Num);
```

### See Also

- [TextEvent](../Events/TextEvent.md)
- [GetTextEventParamString](GetTextEventParamString.md)
- [GetTextEventParamReal](GetTextEventParamReal.md)
- [GetTextEventParamUUID](GetTextEventParamUUID.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetTextEventParamInteger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetTextEventParamInteger)
- [Source](https://docs.baldursgate3.game/index.php?title=GetTextEventParamInteger)
