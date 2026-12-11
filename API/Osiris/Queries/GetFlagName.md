### Description

Given a `_Flag` returns its name in `_FlagName` as a string.

Parameters:

- `_Flag`: flag GUID from which we want to get its name.
- `_FlagName`: returned name of the flag.

### Full Definitions

`query GetFlagName((FLAG)_Flag, [out](STRING)_FlagName)`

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

- [GetFlagDescription](GetFlagDescription.md)
- [DebugBreak](../Calls/DebugBreak.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetFlagName)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetFlagName)
- [Source](https://docs.baldursgate3.game/index.php?title=GetFlagName)
