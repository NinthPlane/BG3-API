### Description

Returns a number of current Users in the game.

**Return Values:**

- **Success/Failure**: Fails if the server component of the game has not started yet.
- `_UserCount`: Number of current Users.

### Full Definitions

`query GetUserCount([out](INTEGER)_UserCount)`

### Example(s)

```
PROC
PROC_FlagReactionAfterDialog(_Player, _State_EndEpilogue)
AND
GetUserCount(_Count)
AND
_Count > 1
THEN
ClearFlag((FLAG)_State_EndEpilogue, _Player, 0);
ReadyCheckGlobal("ReadyCheck_FinalToast", "ReadyMessage_FinalToast", 1, (CHARACTER)_Player);
```

### See Also

- [GetUserProfileID](GetUserProfileID.md)
- [IterateUsers](../Calls/IterateUsers.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetUserCount)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetUserCount)
- [Source](https://docs.baldursgate3.game/index.php?title=GetUserCount)
