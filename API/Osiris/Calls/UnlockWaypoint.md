### Description

Unlocks the waypoint that was registered using `_WaypointName` for `_Character`, so that it appears in their waypoint list. When they choose to go to the waypoint, they will be teleported to `_Trigger`.

### Further Information

- If no waypoint has been registered with the name `_WaypointName` yet, this call will do nothing.
- `_Trigger` must be global, otherwise this call will do nothing. The reason is the engine supports going to a waypoint in another level, and only global objects can be referenced while in another level.
- Unlocking a waypoint for a character only unlocks it for that specific character. This means you have to unlock it for each player individually.
- You can use the shared mod helper `DB_WaypointInfo` to register waypoints and to support easily locking/unlocking them per party.
- Unlocking a waypoint this way does not automatically enable the anchor/waypoint travel button near the minimap, unless your mod depends on the main campaign.

### Full Definitions

`call UnlockWaypoint((STRING)_WaypointName, (TRIGGER)_Trigger, (CHARACTER)_Character)`

### Example(s)

```
PROC
PROC_UnlockWaypointForAll((STRING)_WaypointID)
AND
DB_WaypointInfo(_, _WaypointID, _, _)
AND
DB_Players(_Player)
THEN
PROC_UnlockWaypoint(_WaypointID, _Player);
```

### See Also

- [TeleportToWaypoint](../Events/TeleportToWaypoint.md)
- [TeleportToFleeWaypoint](../Events/TeleportToFleeWaypoint.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UnlockWaypoint)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UnlockWaypoint)
- [Source](https://docs.baldursgate3.game/index.php?title=UnlockWaypoint)
