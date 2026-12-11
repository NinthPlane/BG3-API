### Description

Event that fires whenever the `AppearAt` call fails.

Parameters:

- `_Character` - The character that tried to teleport
- `_AppearEvent` - The original `(STRING)_AppearEvent)` present on the `AppearAt` call that failed.

### Further Information

- `AppearAt` call does not work with corpses (use `SetOnStage` instead), so calling `AppearAt` on corpses does not fire this event, even if the call fails to make the corpse appear.
- Most commonly, the cause of failure is lack of free area for the entity to be teleported to.
- If the original `AppearAt` call was called with `_PreventTeleportOnFailure(1)` this event will not fire even if the call failed, since the teleport attempt is prevented.

### Full Definitions

`event AppearTeleportFailed((CHARACTER)_Character, (STRING)_AppearEvent)`

### Example(s)

```
IF
AppearTeleportFailed(_Ogre, _)
AND
DB_FOR_SchoolOgre_SummonPlayer(_Ogre, _Player)
THEN
SetOnStage(_Ogre, 0);
NOT DB_FOR_SchoolOgre_SummonPlayer(_Ogre, _Player);
```

### See Also

- [Teleported](Teleported.md)
- [ItemTeleported](ItemTeleported.md)
- [TeleportedToCamp](TeleportedToCamp.md)
- [TeleportedFromCamp](TeleportedFromCamp.md)
- [TeleportToFromCamp](TeleportToFromCamp.md)
- [TeleportToWaypoint](TeleportToWaypoint.md)
- [TeleportToFleeWaypoint](TeleportToFleeWaypoint.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AppearTeleportFailed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AppearTeleportFailed)
- [Source](https://docs.baldursgate3.game/index.php?title=AppearTeleportFailed)
