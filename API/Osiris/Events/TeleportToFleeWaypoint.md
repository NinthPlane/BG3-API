### Description

Event that gets thrown whenever a character is teleported to a Waypointed due to fleeing combat.

Parameters:

- `_Character` - Character that gets teleported.
- `_Trigger` - Destination trigger associated with the Waypoint.

### Further Information

- When this event fires, no event TeleportToWaypoint event is fired alongside it. This event replaces that event.

### Full Definitions

`event TeleportToFleeWaypoint((CHARACTER)_Character, (TRIGGER)_Trigger)`

### Example(s)

```
IF
TeleportToFleeWaypoint(_Player, _Test_WaypointTrigger)
AND
DB_Players(_Player)
AND
NOT DB_TEST_BlockedWaypoints(_Test_WaypointTrigger)
THEN
PROC_WaypointTeleportTo(_Player, _Test_WaypointTrigger);
```

### See Also

- [Teleported](Teleported.md)
- [ItemTeleported](ItemTeleported.md)
- [TeleportedToCamp](TeleportedToCamp.md)
- [TeleportedFromCamp](TeleportedFromCamp.md)
- [TeleportToFromCamp](TeleportToFromCamp.md)
- [TeleportToWaypoint](TeleportToWaypoint.md)
- [AppearTeleportFailed](AppearTeleportFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TeleportToFleeWaypoint)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TeleportToFleeWaypoint)
- [Source](https://docs.baldursgate3.game/index.php?title=TeleportToFleeWaypoint)
