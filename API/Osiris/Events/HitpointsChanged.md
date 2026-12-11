### Description

Event is sent when HP value of character or item changes. `_Percentage` represents the hp value of the entity after the hp change that triggered the event takes effect.

### Further Information

This event is sent for entities only in case they are not currently shapeshifted (either via `POLYMORPH_Status` or [Transform](../Calls/Transform.md)) with a shapeshift rule that has HP column filled in (you can check that in UUID editor): in that case, [ShapeshiftedHitpointsChanged](ShapeshiftedHitpointsChanged.md) is sent instead.

### Full Definitions

`event HitpointsChanged((GUIDSTRING)_Entity, (REAL)_Percentage)`

### Example(s)

```
IF
HitpointsChanged((CHARACTER)_Hag,_)
AND
GetHitpoints(_Hag,_HP)
AND
_HP <= 0
AND
QRY_OnlyOnce("HagVomitsOutDeadVanra")
AND
NOT DB_GlobalFlag((FLAG)_Event_TeleportVanraToHag)
AND
NOT QRY_HagVomitsVanra_AddCharactersInTrigger((DIALOGRESOURCE)_HagVomitsOutDeadVanra)
THEN
PROC_HagKilled_SpawnDeadVanra();
```

### See Also

- [SetHitpoints](../Calls/SetHitpoints.md)
- [SetHitpointsPercentage](../Calls/SetHitpointsPercentage.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HitpointsChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HitpointsChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=HitpointsChanged)
