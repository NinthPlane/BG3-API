### Description

Makes `_Target` the currently controlled/focused character for its owning user ([GetReservedUserID](../Queries/GetReservedUserID.md)) /player.

- **Success/Failure**: Fails if `_Target` does not exist or is NULL.
- `_User`: The user ID of the player to which `_Target` is assigned. If it is not assigned to anyone, the special value `-65536` is returned.

### Further Information

- "Users" are the game term for human players in the game. Every client that connects to the game, including the one that started the host game, gets assigned a User ID.
- User IDs are volatile: they can change at any time, in particular when loading a saved game, or when someone disconnects and reconnects. Never store this value in a database. Only use it immediately after requesting it, within the same frame. If you need a persistent identifier for a user (or rather, user profile), pass the result of this query to [GetUserProfileID](../Queries/GetUserProfileID.md).

### Full Definitions

`call MakePlayerActive((CHARACTER)_Target)`

### Example(s)

```
IF
DialogEnded((DIALOGRESOURCE)_BalthazarLab_Circle, _ID)
AND
DB_DialogPlayers(_ID, _Player, _)
AND
GetFlag((FLAG)_Circle_Event_Use, _Player, 1)
THEN
MakePlayerActive((CHARACTER)_Player);
SetTag(_BalthazarLab_Circle, (TAG)_ITEMINTERACTION_UNLOCKED);
ClearFlag((FLAG)_Circle_Event_Use, _Player, 0);
Use((CHARACTER)_Player, _BalthazarLab_Circle, 1, 0, "");
```

### See Also

- [GetReservedUserID](../Queries/GetReservedUserID.md)
- [GetUserProfileID](../Queries/GetUserProfileID.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MakePlayerActive)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MakePlayerActive)
- [Source](https://docs.baldursgate3.game/index.php?title=MakePlayerActive)
