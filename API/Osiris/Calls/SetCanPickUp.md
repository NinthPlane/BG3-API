### Description

Enables or disables an item from getting picked up by characters.

### Further Information

If this is set to false, the item may still be moveable, but unable to get added to an inventory. See [SetMovable](SetMovable.md).

If this is called on an item that is currently in an inventory, it will be dropped at the top inventory holder’s position. See [Drop](Drop.md) and [DroppedBy](../Events/DroppedBy.md).

This can be queried with [GetCanPickUp](../Queries/GetCanPickUp.md). Note that this does not get reset after a story reload! You will have to manually revert it to its desired state in the init.

### Full Definitions

`call SetCanPickUp((ITEM)_Item, (INTEGER)_Bool)`

### Example(s)

```
IF
EntityEvent((CHARACTER)_CrecheCaptain, "CaptainWalkToBarrier")
AND
IsInInventoryOf((ITEM)_CaptainBarrierKey, (CHARACTER)_CrecheCaptain, 1)
THEN
PROC_TryStartAD((DIALOGRESOURCE)_AD_CaptainSendsPlayerToInquisitior, _CrecheCaptain);
SetFlag((FLAG)_State_CaptainBarrierDeactivated, NULL_00000000-0000-0000-0000-000000000000, 0);
TeleportTo(_CaptainBarrierKey, _CaptainsOffice_KeyInsertedPosition, "", 0, 0, 0, 0, 0);
SetGravity(_CaptainBarrierKey, GRAVITYTYPE.Disabled, NULL_00000000-0000-0000-0000-000000000000);
SetCanPickUp(_CaptainBarrierKey, 0);
PROC_PeacefulResolveIfAlive();
```

### See Also

- [PickupFailed](../Events/PickupFailed.md)
- [Pickup](Pickup.md)
- [GetCanPickUp](../Queries/GetCanPickUp.md)
- [AddedTo](../Events/AddedTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetCanPickUp)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetCanPickUp)
- [Source](https://docs.baldursgate3.game/index.php?title=SetCanPickUp)
