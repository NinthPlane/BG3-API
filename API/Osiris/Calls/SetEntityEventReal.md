### Description

Like [SetEntityEvent](SetEntityEvent.md) but with an additional parameter `_RealParam`.

### Further Information

See [SetEntityEvent](SetEntityEvent.md) for more information.

Event is not sent to Osiris, and must be caught in Anubis/Constellations.

### Full Definitions

`call SetEntityEventReal((GUIDSTRING)_Object, (STRING)_Event, (REAL)_RealParam, (INTEGER)_Unicast)`

`call SetEntityEventReal((GUIDSTRING)_Object, (STRING)_Event, (REAL)_RealParam)`

### Example(s)

```
IF
TurnStarted(_Harpy)
AND
DB_Harpies((CHARACTER)_Harpy,_)
AND
HasActiveStatus(_Harpy,"LURING_SONG_AURA",1)
THEN
SetEntityEventReal(_Harpy,"GLO_CombatWait",2.0);
```

### See Also

- [EntityEvent](../Events/EntityEvent.md)
- [DualEntityEvent](../Events/DualEntityEvent.md)
- [SetEntityEvent](SetEntityEvent.md)
- [SetDualEntityEvent](SetDualEntityEvent.md)
- [SetDualEntityEventReal](SetDualEntityEventReal.md)
- [SetEntityEventDialog](SetEntityEventDialog.md)
- [SetDualEntityEventDialog](SetDualEntityEventDialog.md)
- [SetEntityEventGuid](SetEntityEventGuid.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetEntityEventReal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetEntityEventReal)
- [Source](https://docs.baldursgate3.game/index.php?title=SetEntityEventReal)
