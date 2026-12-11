### Description

Thrown when the level has been loaded and is ready at the server side, but not yet at the client side.

Parameters:

- `_LevelName`: The identifier name of the level that has been loaded

### Further Information

See [LevelGameplayStarted](LevelGameplayStarted.md).

### Full Definitions

`event LevelLoaded((STRING)_NewLevel)`

### Example(s)

```
IF
LevelLoaded((STRING)_NewRegion)
THEN
DB_CurrentLevel(_NewRegion);
```

### See Also

- [EnteredLevel](EnteredLevel.md)
- [LevelGameplayReady](LevelGameplayReady.md)
- [LevelGameplayStarted](LevelGameplayStarted.md)
- [LevelTemplateLoaded](LevelTemplateLoaded.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LevelLoaded)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LevelLoaded)
- [Source](https://docs.baldursgate3.game/index.php?title=LevelLoaded)
