### Description

Returns the string identification of a startup level for the current active mod.

### Full Definitions

`query GetActiveModStartupLevel([out](STRING)_LevelName)`

### Example(s)

```
IF
CharacterCreationFinished()
AND
GetActiveModStartupLevel(_FirstLevel)
AND
DB_CharacterCreationTransitionInfo(_FirstLevel,(STRING)_Movie)
AND
DB_Players(_Char)
THEN
PROC_MovePartyToStart(_Char,_FirstLevel,_Movie);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetActiveModStartupLevel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetActiveModStartupLevel)
- [Source](https://docs.baldursgate3.game/index.php?title=GetActiveModStartupLevel)
