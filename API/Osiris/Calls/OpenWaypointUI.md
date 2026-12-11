### Description

Opens the UI menu for `_Character`. If accessed trough using a Waypoint, it will be `_CurrentWaypoint` linked to `_Item`. If \_Character uses the waypoint while fleeing, then `_IsFleeing` will be “1” (and the teleport will trigger the [TeleportToFleeWaypoint](../Events/TeleportToFleeWaypoint.md) instead of [TeleportToWaypoint](../Events/TeleportToWaypoint.md)).

### Full Definitions

`call OpenWaypointUI((CHARACTER)_Character, (STRING)_CurrentWaypoint, (ITEM)_Item, (INTEGER)_IsFleeing)`

### See Also

- [TeleportToWaypoint](../Events/TeleportToWaypoint.md)
- [TeleportToFleeWaypoint](../Events/TeleportToFleeWaypoint.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OpenWaypointUI)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OpenWaypointUI)
- [Source](https://docs.baldursgate3.game/index.php?title=OpenWaypointUI)
