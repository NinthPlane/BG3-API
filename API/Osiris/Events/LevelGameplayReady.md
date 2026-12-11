### Description

Thrown when a level has been loaded and is ready at both the server and client side, and the gameplay logic on the client side has also started running.

### Further Information

See [LevelGameplayStarted](LevelGameplayStarted.md).

### Full Definitions

`event LevelGameplayReady((STRING)_LevelName, (INTEGER)_IsEditorMode)`

### Example(s)

```
IF
LevelGameplayReady("CTY_Main_A", _)
AND
DB_GLO_BUGFIX_GUSX7895_AddCustomDefeatedState(1)
THEN
NOT DB_GLO_BUGFIX_GUSX7895_AddCustomDefeatedState(1);
DB_BUGFIX_Marker("GUSX-7895");
DB_CustomDefeatedState(_Player_Astarion, "LOW_CAZADORSPALACE_RITUAL_INCAPACITATED");
```

### See Also

- [LevelGameplayStarted](LevelGameplayStarted.md)
- [LevelLoaded](LevelLoaded.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LevelGameplayReady)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LevelGameplayReady)
- [Source](https://docs.baldursgate3.game/index.php?title=LevelGameplayReady)
