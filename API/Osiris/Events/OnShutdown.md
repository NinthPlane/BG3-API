### Description

Event sent when the game is shut down. `_IsEditorMode` will be 1 if the game is run in the editor and 0 if not.

### Full Definitions

`event OnShutdown((INTEGER)_IsEditorMode)`

### Example(s)

```
IF
OnShutdownGameOption(_)
AND
DB_Misc_Tentacles(_Tentacle)
THEN
SetForceUpdate(_Tentacle, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OnShutdown)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OnShutdown)
- [Source](https://docs.baldursgate3.game/index.php?title=OnShutdown)
