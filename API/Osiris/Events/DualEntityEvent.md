### Description

Like [EntityEvent](EntityEvent.md) but with 2 entities. These events may come from [SetDualEntityEvent](../Calls/SetDualEntityEvent.md), but also from other APIs and within code.

### Full Definitions

`event DualEntityEvent((GUIDSTRING)_Object1, (GUIDSTRING)_Object2, (STRING)_Event)`

### Example(s)

```
IF
UseFinished(_Player,_Item, 0)
AND
DB_Players(_Player)
AND
NOT DB_CustomUseItemResponse(_Player,_Item,0)
AND
IsLocked(_Item, 1)
THEN
SetDualEntityEvent(_Player, _Item, "GLO_UsedLockedItem");
IF
DualEntityEvent(_Player, _Item, "GLO_UsedLockedItem")
THEN
...
```

### See Also

- [EntityEvent](EntityEvent.md)
- [SetEntityEvent](../Calls/SetEntityEvent.md)
- [SetDualEntityEvent](../Calls/SetDualEntityEvent.md)
- [SetEntityEventReal](../Calls/SetEntityEventReal.md)
- [SetDualEntityEventReal](../Calls/SetDualEntityEventReal.md)
- [SetEntityEventDialog](../Calls/SetEntityEventDialog.md)
- [SetDualEntityEventDialog](../Calls/SetDualEntityEventDialog.md)
- [SetEntityEventGuid](../Calls/SetEntityEventGuid.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DualEntityEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DualEntityEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=DualEntityEvent)
