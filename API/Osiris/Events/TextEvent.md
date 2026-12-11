### Description

Event with name `_Event` thrown from ReCon with command `oe _Event`.

### Full Definitions

`event TextEvent((STRING)_Event)`

### Example(s)

```
IF
TextEvent("PlayDebugText")
AND
GetHostCharacter(_Player)
THEN
DebugText(_Player, "Playing Debug Text");
```

### See Also

- [GetTextEventParamString](../Queries/GetTextEventParamString.md)
- [GetTextEventParamInteger](../Queries/GetTextEventParamInteger.md)
- [GetTextEventParamReal](../Queries/GetTextEventParamReal.md)
- [GetTextEventParamUUID](../Queries/GetTextEventParamUUID.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TextEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TextEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=TextEvent)
