### Description

Is thrown when a player with `_UserID` disconnects from the ongoing game.

### Further Information

- "Users" are the game term for human players in the game. Every client that connects to the game, including the one that started the host game, gets assigned a User ID.
- User IDs are volatile: they can change at any time, in particular when loading a saved game, or when someone disconnects and reconnects. `_UserProfileID` contains a persistent User identifier.

### Full Definitions

`event UserDisconnected((INTEGER)_UserID, (STRING)_UserName, (STRING)_UserProfileID)`

### Example(s)

```
IF
UserDisconnected(_UserID,_,_)
AND
DB_ResetTutorialsRequest(_UserID, _TutCompleted)
THEN
NOT DB_ResetTutorialsRequest(_UserID, _TutCompleted);
```

### See Also

- [UserConnected](UserConnected.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UserDisconnected)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UserDisconnected)
- [Source](https://docs.baldursgate3.game/index.php?title=UserDisconnected)
