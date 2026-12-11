### Description

Event that is thrown whenever an `ITEM` type entity is teleported trough any means.

### Further Information

- Note that unlike event Teleported , the event does not inform about cause or spell used for the teleportation.
- Items only fire this event if existing directly on the World. Items in the inventory of characters or items inside containers will not fire this event.

`(ITEM)_Target` - Item that got teleported.

`(REAL)_OldX, (REAL)_OldY, (REAL)_OldZ` - Old position of the target.

`(REAL)_NewX, (REAL)_NewY, (REAL)_NewZ` - New position of the target.

### Full Definitions

`event ItemTeleported((ITEM)_Target, (REAL)_OldX, (REAL)_OldY, (REAL)_OldZ, (REAL)_NewX, (REAL)_NewY, (REAL)_NewZ)`

### Example(s)

```
IF
ItemTeleported((ITEM)_Object, _, _, _, _, _, _)
AND
QRY_IsExistingItem(_Object, 1)
AND
DB_TeleportToAndOffStage((GUIDSTRING)_Object)
THEN
PROC_SetOnStage(_Object, 0)
```

### See Also

- [Teleported](Teleported.md)
- [TeleportedToCamp](TeleportedToCamp.md)
- [TeleportedFromCamp](TeleportedFromCamp.md)
- [TeleportToFromCamp](TeleportToFromCamp.md)
- [TeleportToWaypoint](TeleportToWaypoint.md)
- [TeleportToFleeWaypoint](TeleportToFleeWaypoint.md)
- [AppearTeleportFailed](AppearTeleportFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemTeleported)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemTeleported)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemTeleported)
