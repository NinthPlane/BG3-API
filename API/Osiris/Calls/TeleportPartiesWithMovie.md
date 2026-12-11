### Description

Teleports all player characters to `_Target` and starts playing the movie `_Movie` for all of them. Whenever a player character arrives at its destination, a story event `_Event` will be thrown for them.

### Further Information

- `_Target` must be global if it is located in a different level.
- This call can be used to move all players to a new level.
- `_Movie` can be an empty string.
- Use call `TeleportTo` if you want to teleport individual characters (but not to a different level, unless they are NPCs).

### Full Definitions

`call TeleportPartiesWithMovie((GUIDSTRING)_Target, (STRING)_Event, (STRING)_Movie)`

### See Also

- [Teleported](../Events/Teleported.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TeleportPartiesWithMovie)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TeleportPartiesWithMovie)
- [Source](https://docs.baldursgate3.game/index.php?title=TeleportPartiesWithMovie)
