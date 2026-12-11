### Description

Given a `_Flag` returns its description in `_FlagDescription` as a string.

Parameters:

- `_Flag`: flag GUID from which we want to get its name.
- `_FlagDescription`: returned description of the flag.

### Full Definitions

`query GetFlagDescription((FLAG)_Flag, [out](STRING)_FlagDescription)`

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

- [GetFlagName](GetFlagName.md)
- [DebugBreak](../Calls/DebugBreak.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetFlagDescription)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetFlagDescription)
- [Source](https://docs.baldursgate3.game/index.php?title=GetFlagDescription)
