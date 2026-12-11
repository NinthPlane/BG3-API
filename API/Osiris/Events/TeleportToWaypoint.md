### Description

Event that fires whenever a character requests fast travel to a Waypoint.

Parameters:

- `_Character` - Character that gets teleported.
- `_Trigger` - Destination trigger associated with the Waypoint.

### Further Information

- If the player fled a combat and got teleported to a waypoint for that reason, a event [TeleportToFleeWaypoint](TeleportToFleeWaypoint.md) is sent instead.
- If the player teleports to camp waypoint, this event won’t fire. Instead, a event [TeleportToFromCamp](TeleportToFromCamp.md) is sent instead.

### Full Definitions

`event TeleportToWaypoint((CHARACTER)_Character, (TRIGGER)_Trigger)`

### Example(s)

```
IF
TeleportToWaypoint(_Char, _Trigger)
AND
NOT QRY_GLO_BlockTeleportToWaypoint(_Char, _Trigger)
THEN
PROC_WaypointTeleportTo(_Char, _Trigger);
```

### See Also

- [Teleported](Teleported.md)
- [ItemTeleported](ItemTeleported.md)
- [TeleportedToCamp](TeleportedToCamp.md)
- [TeleportedFromCamp](TeleportedFromCamp.md)
- [TeleportToFromCamp](TeleportToFromCamp.md)
- [TeleportToFleeWaypoint](TeleportToFleeWaypoint.md)
- [AppearTeleportFailed](AppearTeleportFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TeleportToWaypoint)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TeleportToWaypoint)
- [Source](https://docs.baldursgate3.game/index.php?title=TeleportToWaypoint)
