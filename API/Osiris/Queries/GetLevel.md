### Description

Returns the `_Object`**'**s `_Level`.

### Full Definitions

`query GetLevel((GUIDSTRING)_Object, [out](INTEGER)_Level)`

### Example(s)

```
PROC
PROC_GLO_GithChokepoint_CheckLevel((CHARACTER)_Player)
AND
DB_CurrentLevel(_CurrentLevel)
AND
DB_PLA_GithChokepoint_LevelRequirement(_CurrentLevel, _LevelRequired)
AND
GetLevel(_Player, _Level)
AND
_Level >= _LevelRequired
AND
SysCount("DB_Players", 1, _PlayerCount)
AND
_PlayerCount >= 3
THEN
SetFlag((FLAG)_GithChokepoint_State_MeetsLevel, 0);
```

### See Also

- [SetLevel](../Calls/SetLevel.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetLevel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetLevel)
- [Source](https://docs.baldursgate3.game/index.php?title=GetLevel)
