### Description

Thrown when a new player with `_UserID` created their avatar `_Character` and the guardian `_Daisy` in the character creator and connects to an **existing** game.

### Further Information

- "Users" are the game term for human players in the game. Every client that connects to the game, including the one that started the host game, gets assigned a User ID.
- User IDs are volatile: they can change at any time, in particular when loading a saved game, or when someone disconnects and reconnects. Never store this value in a database. Only use it immediately after requesting it, within the same frame. If you need a persistent identifier for a user (or rather, user profile), pass the result of this query to [GetUserProfileID](../Queries/GetUserProfileID.md).

### Full Definitions

`event UserAvatarCreated((INTEGER)_UserID, (CHARACTER)_Avatar, (CHARACTER)_Daisy)`

### Example(s)

```
IF
UserAvatarCreated(_UserID, _Char, _Daisy)
THEN
DB_GLO_PlayerCharactersSetup(1);
```

### See Also

- [GetUserProfileID](../Queries/GetUserProfileID.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UserAvatarCreated)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UserAvatarCreated)
- [Source](https://docs.baldursgate3.game/index.php?title=UserAvatarCreated)
