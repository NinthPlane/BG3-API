### Description

Sends the Entity Event `_Event` with `_Object` and `_Event` parameters.

### Further Information

By default `_Unicast` is set to 0 and a broadcast will be sent.

Unicast - The event will only be sent to Osiris, and the EntityEvent handlers of Anubis states that are attached to `_Object`.

Broadcast - The event is sent to Osiris and all `EntityEvent` handlers of all entities in the current level.

### Full Definitions

`call SetEntityEvent((GUIDSTRING)_Object, (STRING)_Event, (INTEGER)_Unicast)`

`call SetEntityEvent((GUIDSTRING)_Object, (STRING)_Event)`

### Example(s)

```
...
THEN
SetEntityEvent(_Object, "MyEntityEvent", 1);
IF
EntityEvent(_Object, "MyEntityEvent")
THEN
...
```

### See Also

- [EntityEvent](../Events/EntityEvent.md)
- [DualEntityEvent](../Events/DualEntityEvent.md)
- [SetDualEntityEvent](SetDualEntityEvent.md)
- [SetEntityEventReal](SetEntityEventReal.md)
- [SetDualEntityEventReal](SetDualEntityEventReal.md)
- [SetEntityEventDialog](SetEntityEventDialog.md)
- [SetDualEntityEventDialog](SetDualEntityEventDialog.md)
- [SetEntityEventGuid](SetEntityEventGuid.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetEntityEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetEntityEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=SetEntityEvent)
