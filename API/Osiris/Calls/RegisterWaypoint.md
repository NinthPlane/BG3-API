### Description

Registers a new waypoint with the game engine. The name of the waypoint in the waypoint list is given by the translated string whose key is `_WaypointName`, and the object that represents the shrine in the game world is `_Item`. The location of `_Item` is where the whirlwind-style icon appears on the (mini-)map.

### Further Information

- `_Item` must be global, otherwise this call will not do anything. The reason is the engine supports going to a waypoint in another level, and only global objects can be referenced while in another level.
- Registering a waypoint by itself does not unlock it for anyone. ([UnlockWaypoint](UnlockWaypoint.md))

### Full Definitions

`call RegisterWaypoint((STRING)_WaypointName, (ITEM)_Item)`

### Example(s)

```
IF
DB_WaypointInfo((STRING)_GroupID,(STRING)_WaypointID,(ITEM)_WaypointItem,(TRIGGER)_TeleportTrigger)
THEN
RegisterWaypoint(_WaypointID,_WaypointItem);
```

### See Also

- [UnlockWaypoint](UnlockWaypoint.md)
- [LockWaypoint](LockWaypoint.md)
- [TeleportToWaypoint](../Events/TeleportToWaypoint.md)
- [TeleportToFleeWaypoint](../Events/TeleportToFleeWaypoint.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RegisterWaypoint)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RegisterWaypoint)
- [Source](https://docs.baldursgate3.game/index.php?title=RegisterWaypoint)
