### Description

Returns an assert with the `_Message` as the contents of it that will pause the game.

Parameters:

- `_Message`: string to show in the body of the assert.

### Further Information

Keep in mind that this will only happen in the editor as this is only used for debugging. Other tools useful for debugging are [DebugText](DebugText.md) and [DebugLog](DebugLog.md).

### Full Definitions

`call DebugBreak((STRING)_Message)`

### Example(s)

```
PROC
PROC_GetFlagInfo((FLAG)_Flag)
AND
GetFlagName(_Flag, _FlagName)
AND
GetFlagDescription(_Flag, _FlagDescription)
AND
Concatenate(_FlagName, ": ", _Substring)
AND
Concatenate(_Substring, _FlagDescription, _Message)
THEN
DebugBreak(_Message);
```

### See Also

- [DebugText](DebugText.md)
- [DebugLog](DebugLog.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DebugBreak)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DebugBreak)
- [Source](https://docs.baldursgate3.game/index.php?title=DebugBreak)
