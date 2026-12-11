### Description

Thrown when a level starts unloading.

Parameters:

- `_LevelName`: The identifier name of the level that is being unloaded

### Further Information

At this point the level is still present on the server side, so all entities in the level are still available. Be careful with starting operations that may take a while to complete though, since they are about to be unloaded.

### Full Definitions

`event LevelUnloading((STRING)_Level)`

### See Also

- [LevelLoaded](LevelLoaded.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LevelUnloading)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LevelUnloading)
- [Source](https://docs.baldursgate3.game/index.php?title=LevelUnloading)
