### Description

Locks the waypoint that was previously unlocked ([UnlockWaypoint](UnlockWaypoint.md)) using `_WaypointName` for a specified `_Character`, so that it no longer appears in their waypoint list.

### Further Information

- If no waypoint has been registered or unlocked for `_Character` with the name `_WaypointName` yet, this call will not do anything.
- Locking a waypoint for a character only locks it for that specific character. This means you have to lock it for each player individually.

### Full Definitions

`call LockWaypoint((STRING)_WaypointName, (CHARACTER)_Character)`

`proc PROC_LockWaypoint((STRING)_WaypointID, (CHARACTER)_Player)`

`proc PROC_LockWaypointForAll((STRING)_WaypointID)`

### Example(s)

```
PROC
PROC_LockWaypoint((STRING)_WaypointID,(CHARACTER)_Player)
AND
DB_WaypointUnlocked(_WaypointID,_Player)
THEN
LockWaypoint(_WaypointID,_Player);
```

### See Also

- [UnlockWaypoint](UnlockWaypoint.md)
- [RegisterWaypoint](RegisterWaypoint.md)
- [TeleportToWaypoint](../Events/TeleportToWaypoint.md)
- [TeleportToFleeWaypoint](../Events/TeleportToFleeWaypoint.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LockWaypoint)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LockWaypoint)
- [Source](https://docs.baldursgate3.game/index.php?title=LockWaypoint)
