### Description

This event is fired whenever character is teleported trough any means.

Parameters:

- `_Target` - Character that got teleported.
- `_Cause` - The Character that caused the teleport.
- `_OldX, _OldY, _OldZ` - Old position of the target.
- `_NewX, _NewY, _NewZ` - New position of the target.
- `_Spell` - If a spell was used, the name of the spell in STRING format.

### Further Information

- Note that the event does only fire for `CHARACTER` type entities.
- Corpses of `CHARACTER` type entities also fire this event, but they must not be on a container / inventory.
- If character got teleported trough script, the `_Spell` field will return `"Invalid"`.
- If no `_Cause` exists, it will return `NULL_00000000-0000-0000-0000-000000000000`

### Full Definitions

`event Teleported((CHARACTER)_Target, (CHARACTER)_Cause, (REAL)_OldX, (REAL)_OldY, (REAL)_OldZ, (REAL)_NewX, (REAL)_NewY, (REAL)_NewZ, (STRING)_Spell)`

### See Also

- [ItemTeleported](ItemTeleported.md)
- [TeleportedToCamp](TeleportedToCamp.md)
- [TeleportedFromCamp](TeleportedFromCamp.md)
- [TeleportToFromCamp](TeleportToFromCamp.md)
- [TeleportToWaypoint](TeleportToWaypoint.md)
- [TeleportToFleeWaypoint](TeleportToFleeWaypoint.md)
- [AppearTeleportFailed](AppearTeleportFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Teleported)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Teleported)
- [Source](https://docs.baldursgate3.game/index.php?title=Teleported)
