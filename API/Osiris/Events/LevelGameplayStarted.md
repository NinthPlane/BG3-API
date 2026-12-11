### Description

Thrown when a level has been loaded and is ready at both the server and client side.

Parameters:

- `_LevelName`: The identifier name of the level that has been loaded
- `_IsEditorMode`: Indicates whether the game is run in the editor or not

### Further Information

- The logic of the game engine is split into a server and a client side, even in single player mode. Some important things that run on the client side are visual effects and physics.
- An example of something that is done only when the client side is ready, is playing the effect of the source collars on the characters in the tutorial and Fort Joy levels in DOS2 (since they're visual effects, and hence do not work if started when only the server side is ready)
- See [LevelLoaded](LevelLoaded.md) for the event that is thrown when the level is ready on the server side (this happens before it is ready on the client side).
- This event is also thrown when loading a savegame, so add additional logic for code that should be executed only the first time when this level is started (or trigger it from the INIT section of a story goal tied to this region instead).
- When this event fires, the gamplay client *logic* is not yet running. Use [LevelGameplayReady](LevelGameplayReady.md) in that case. If you are not sure whether the gameplay logic needs to be running or not for the calls you use, it’s safest to use [LevelGameplayReady](LevelGameplayReady.md).

### Full Definitions

`event LevelGameplayStarted((STRING)_LevelName, (INTEGER)_IsEditorMode)`

### Example(s)

```
IF
LevelGameplayStarted(_Level, _)
THEN
DB_ActiveLevel(_Level);
```

### See Also

- [LevelGameplayReady](LevelGameplayReady.md)
- [LevelLoaded](LevelLoaded.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LevelGameplayStarted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LevelGameplayStarted)
- [Source](https://docs.baldursgate3.game/index.php?title=LevelGameplayStarted)
