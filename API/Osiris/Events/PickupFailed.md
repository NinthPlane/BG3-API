### Description

Fires when a character `_Character` attempted to pick up item `_Item` and failed to do so (because the character was interrupted, item cannot be picked up, item was picked up or moved out of reach, …).

### Further Information

There is no equivalent “PickupSucceeded“ event, but there is the [AddedTo](AddedTo.md) event.

### Full Definitions

`event PickupFailed((CHARACTER)_Character, (ITEM)_Item)`

### Example(s)

```
IF
PickupFailed((CHARACTER)_Player,(ITEM)S_SlipperyFish)
AND
DB_Players(_Player)
THEN
PROC_TryStartAD((DIALOGRESOURCE)GLO_WhoopsieDaisy,_Player);
```

### See Also

- [Pickup](../Calls/Pickup.md)
- [SetCanPickUp](../Calls/SetCanPickUp.md)
- [GetCanPickUp](../Queries/GetCanPickUp.md)
- [AddedTo](AddedTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PickupFailed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PickupFailed)
- [Source](https://docs.baldursgate3.game/index.php?title=PickupFailed)
