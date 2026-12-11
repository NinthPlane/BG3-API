### Description

Event that fires when a Character gets teleported to camp (usually because players used the “Go to Camp” option).

Parameters:

- `_Character` - The character that got teleported to camp.

### Further Information

- Note that it fires both for PCs and NPCs.
- The event needs a `CampRegionTrigger` in the Camp properly set, otherwise it won’t fire at all.

### Full Definitions

`event TeleportedToCamp((CHARACTER)_Character)`

### Example(s)

```
IF
TeleportedToCamp(_GLO_Nightsong)
THEN
SetHitpointsPercentage(_GLO_Nightsong, 100.0);
```

### See Also

- [Teleported](Teleported.md)
- [ItemTeleported](ItemTeleported.md)
- [TeleportedFromCamp](TeleportedFromCamp.md)
- [TeleportToFromCamp](TeleportToFromCamp.md)
- [TeleportToWaypoint](TeleportToWaypoint.md)
- [TeleportToFleeWaypoint](TeleportToFleeWaypoint.md)
- [AppearTeleportFailed](AppearTeleportFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TeleportedToCamp)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TeleportedToCamp)
- [Source](https://docs.baldursgate3.game/index.php?title=TeleportedToCamp)
