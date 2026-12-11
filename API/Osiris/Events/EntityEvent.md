### Description

Thrown whenever an entity (game object) receives an event. These events may come from [SetEntityEvent](../Calls/SetEntityEvent.md), but many other APIs also throw events to objects and all of these can be caught using this event.

### Further Information

If a call requires a string for an event related to 1 entity, it is mostly likely an Entity Event being called.

E.g. [TeleportTo](../Calls/TeleportTo.md) or [CharacterMoveTo](../Calls/CharacterMoveTo.md).

### Full Definitions

`event EntityEvent((GUIDSTRING)_Object, (STRING)_Event)`

### Example(s)

```
...
THEN
TeleportTo(_SourceObject, _TargetObject, "TeleportEntityEvent");
IF
EntityEvent(_Object, "TeleportEntityEvent")
THEN
...
```

### See Also

- [DualEntityEvent](DualEntityEvent.md)
- [SetEntityEvent](../Calls/SetEntityEvent.md)
- [SetDualEntityEvent](../Calls/SetDualEntityEvent.md)
- [SetEntityEventReal](../Calls/SetEntityEventReal.md)
- [SetDualEntityEventReal](../Calls/SetDualEntityEventReal.md)
- [SetEntityEventDialog](../Calls/SetEntityEventDialog.md)
- [SetDualEntityEventDialog](../Calls/SetDualEntityEventDialog.md)
- [SetEntityEventGuid](../Calls/SetEntityEventGuid.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EntityEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EntityEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=EntityEvent)
