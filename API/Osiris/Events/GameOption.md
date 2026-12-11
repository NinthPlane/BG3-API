### Description

An event used to catch certain startup parameters and react to them in script.

- `_Key` - the startup parameter you are detecting
- `_Value` - the expected value of the parameter, this should be 0 (false) or 1 (true)

### Full Definitions

`event GameOption((STRING)_Key, (STRING)_Value)`

### Example(s)

```
IF
GameOption("skipCrashCinematic","1")
THEN
DB_CRA_SkipCrashCinematic(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GameOption)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GameOption)
- [Source](https://docs.baldursgate3.game/index.php?title=GameOption)
