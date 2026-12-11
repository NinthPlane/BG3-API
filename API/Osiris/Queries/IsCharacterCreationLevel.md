### Description

Checks if the provided level is the Character Creation type of level. Such level is loaded after pressing the New Game button.

### Full Definitions

`query IsCharacterCreationLevel((STRING)_LevelName, [out](INTEGER)_Bool)`

### Example(s)

```
IF
LevelLoaded(_Level)
AND
IsCharacterCreationLevel(_Level, 1)
THEN
StartCharacterCreation();
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsCharacterCreationLevel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsCharacterCreationLevel)
- [Source](https://docs.baldursgate3.game/index.php?title=IsCharacterCreationLevel)
