### Description

Returns a persistent UUID string that identifies the user with id `_UserId`.

### Further Information

**Success/Failure**: Fails if the server component of the game has not started yet, or if no player with `_UserId` is connected.

- `_UserProfileID`: A UUID in string format that identifies the profile used by this user. This UUID is persistent across game sessions. The UUID for a profile is randomly generated when the profile is first created.

### Full Definitions

`query GetUserProfileID((INTEGER)_UserId, [out](STRING)_UserProfileID)`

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

- [GetReservedUserID](GetReservedUserID.md)
- [UserAvatarCreated](../Events/UserAvatarCreated.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetUserProfileID)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetUserProfileID)
- [Source](https://docs.baldursgate3.game/index.php?title=GetUserProfileID)
