### Description

Returns `_UserName` of a User with ID `_UserId`.

**Return Values:**

- **Success/Failure**: Fails if the server component of the game has not started yet, or if no player with `_UserId` is connected.
- `_UserName`: Name of the User.

### Further Information

- "Users" are the game term for human players in the game.
- Name of a User is the name of their in-game profile (not the name of their avatar!).
- For any persistent identification it’s better to use Profile ID that can be accessed through GetUserProfileID.

### Full Definitions

`query GetUserName((INTEGER)_UserId, [out](STRING)_UserName)`

### Example(s)

```
...
AND
DB_Players(_Player)
AND
GetReservedUserID(_Player, _UserID)
AND
GetUserName(_UserID, _UserName)
THEN
DebugBreak(_UserName);
```

### See Also

- [GetUserProfileID](GetUserProfileID.md)
- [GetReservedUserID](GetReservedUserID.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetUserName)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetUserName)
- [Source](https://docs.baldursgate3.game/index.php?title=GetUserName)
