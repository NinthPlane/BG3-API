### Description

Like [SetEntityEvent](SetEntityEvent.md) but with an additional parameter `_Dialog`.

### Further Information

See [SetEntityEvent](SetEntityEvent.md) for more information.

Event is not sent to Osiris, and must be caught in Anubis/Constellations.

### Full Definitions

`call SetEntityEventDialog((GUIDSTRING)_Object, (STRING)_Event, (DIALOGRESOURCE)_Dialog, (INTEGER)_Unicast)`

`call SetEntityEventDialog((GUIDSTRING)_Object, (STRING)_Event, (DIALOGRESOURCE)_Dialog)`

### Example(s)

```
PROC
PROC_WaitForEndOfCrimeAD((CHARACTER)_Criminal, (DIALOGRESOURCE)_Dialog)
AND
_Criminal != NULL_00000000-0000-0000-0000-000000000000
AND
IsPartyMember(_Criminal, 1, 0)
THEN
SetEntityEventDialog(_Criminal, "WaitOnDialogEnd", _Dialog, 1);
```

### See Also

- [EntityEvent](../Events/EntityEvent.md)
- [DualEntityEvent](../Events/DualEntityEvent.md)
- [SetEntityEvent](SetEntityEvent.md)
- [SetDualEntityEvent](SetDualEntityEvent.md)
- [SetEntityEventReal](SetEntityEventReal.md)
- [SetDualEntityEventReal](SetDualEntityEventReal.md)
- [SetDualEntityEventDialog](SetDualEntityEventDialog.md)
- [SetEntityEventGuid](SetEntityEventGuid.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetEntityEventDialog)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetEntityEventDialog)
- [Source](https://docs.baldursgate3.game/index.php?title=SetEntityEventDialog)
