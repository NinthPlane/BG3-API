### Description

Sends the Dual Entity Event `_Event` with `_Object1`, `_Object2`, and `_Event` parameters.

### Further Information

See [SetEntityEvent](SetEntityEvent.md) for more information.

### Full Definitions

`call SetDualEntityEvent((GUIDSTRING)_Object1, (GUIDSTRING)_Object2, (STRING)_Event, (INTEGER)_Unicast)`

`call SetDualEntityEvent((GUIDSTRING)_Object1, (GUIDSTRING)_Object2, (STRING)_Event)`

### Example(s)

```
...
THEN
SetDualEntityEvent(_Object1, _Object2, "MyDualEntityEvent", 1);
IF
DualEntityEvent(_Object1, _Object2, "MyDualEntityEvent")
THEN
...
```

### See Also

- [EntityEvent](../Events/EntityEvent.md)
- [DualEntityEvent](../Events/DualEntityEvent.md)
- [SetEntityEvent](SetEntityEvent.md)
- [SetEntityEventReal](SetEntityEventReal.md)
- [SetDualEntityEventReal](SetDualEntityEventReal.md)
- [SetEntityEventDialog](SetEntityEventDialog.md)
- [SetDualEntityEventDialog](SetDualEntityEventDialog.md)
- [SetEntityEventGuid](SetEntityEventGuid.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetDualEntityEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetDualEntityEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=SetDualEntityEvent)
