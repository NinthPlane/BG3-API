### Description

Returns the parameter at the specified `_Number` position in ReCon Text Event as a UUID (GUID).

`oe TextEvent Parameter1 Parameter2`

### Further Information

If the parameter at the `_Number` position is not a valid UUID, the query fails.

### Full Definitions

`query GetTextEventParamUUID((INTEGER)_Number, [out](GUIDSTRING)_Value)`

### Example(s)

```
IF
TextEvent("TestAlarmSound")
AND
GetTextEventParamUUID(1, _AlarmUUID)
THEN
PlaySound(_AlarmUUID, "Vault_AlarmSound_Start");
```

### See Also

- [TextEvent](../Events/TextEvent.md)
- [GetTextEventParamString](GetTextEventParamString.md)
- [GetTextEventParamInteger](GetTextEventParamInteger.md)
- [GetTextEventParamReal](GetTextEventParamReal.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetTextEventParamUUID)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetTextEventParamUUID)
- [Source](https://docs.baldursgate3.game/index.php?title=GetTextEventParamUUID)
