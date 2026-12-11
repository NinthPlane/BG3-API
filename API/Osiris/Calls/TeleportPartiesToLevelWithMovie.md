### Description

Teleports all player characters to the different level `_LevelName` and starts playing the movie `_Movie` for all of them. Whenever a player character arrives at its destination, a story event `_Event` will be thrown for them.

### Further Information

- `_Movie` can be an empty string.
- Use call `TeleportTo` if you want to teleport individual characters (but not to a different level, unless they are NPCs).

### Full Definitions

`call TeleportPartiesToLevelWithMovie((STRING)_LevelName, (STRING)_Event, (STRING)_Movie)`

### See Also

- [Teleported](../Events/Teleported.md)
- [TeleportPartiesWithMovie](TeleportPartiesWithMovie.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TeleportPartiesToLevelWithMovie)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TeleportPartiesToLevelWithMovie)
- [Source](https://docs.baldursgate3.game/index.php?title=TeleportPartiesToLevelWithMovie)
