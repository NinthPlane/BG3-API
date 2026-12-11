### Description

Returns the ID of the user that controls `_Character` in `_User`.

### Further Information

**Success/Failure**: Fails if `_Character` does not exist or is NULL.

- `_User`: The user ID of the player to which `_Character` is assigned. If it is not assigned to anyone, the special value **-65536** is returned.
- "Users" are the game term for human players in the game. Every client that connects to the game, including the one that started the host game, gets assigned a User ID.
- User IDs are volatile: they can change at any time, in particular when loading a saved game, or when someone disconnects and reconnects. Never store this value in a database. Only use it immediately after requesting it, within the same frame. If you need a persistent identifier for a user (or rather, user profile), pass the result of this query to [GetUserProfileID](GetUserProfileID.md).

### Full Definitions

`query GetReservedUserID((CHARACTER)_Character, [out](INTEGER)_UserID)`

### Example(s)

```
QRY
QRY_GLO_Brainquakes_PlayEmperorAD((DIALOGRESOURCE)_EmperorAD,(STRING)_UserProfileID)
AND
DB_Avatars(_Avatar)
AND
GetReservedUserID(_Avatar,_UserID)
AND
GetUserProfileID(_UserID,_UserProfileID)
THEN
PROC_EmperorAD(_Avatar,_EmperorAD);
```

### See Also

- [GetUserProfileID](GetUserProfileID.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetReservedUserID)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetReservedUserID)
- [Source](https://docs.baldursgate3.game/index.php?title=GetReservedUserID)
