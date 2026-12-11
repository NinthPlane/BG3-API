### Description

Makes character `_Character` pick up item `_Item` by starting an Osiris task. Sends an entity event `_Event` when the pickup is successful, unless `_Event` is an empty string ““. If `_ForcePickUpOnFailure` is true, the item will be forced into the character’s inventory should the request for the character to manually go pick it up fail.

### Further Information

A pickup Osiris task on a character can be cancelled with [PurgeOsirisQueue](PurgeOsirisQueue.md).

### Full Definitions

`call Pickup((CHARACTER)_Character, (ITEM)_Item, (STRING)_Event, (INTEGER)_ForcePickUpOnFailure)`

`call Pickup((CHARACTER)_Character, (ITEM)_Item, (STRING)_Event)`

### Example(s)

```
IF
ObjectTimerFinished(_Baelen, "MushroomHunter_PickUpBackpack")
AND
IsInTrigger(_MushroomHunter_Backpack, _MushroomHunter_HunterClearing, 1)
THEN
PROC_ForceStopDialog(_Baelen);
LookAtEntity(_Baelen, _MushroomHunter_Backpack);
Pickup(_Baelen, _MushroomHunter_Backpack, "MushroomHunter_PickedUpBackpackOrScroll");
```

### See Also

- [PickupFailed](../Events/PickupFailed.md)
- [SetCanPickUp](SetCanPickUp.md)
- [GetCanPickUp](../Queries/GetCanPickUp.md)
- [AddedTo](../Events/AddedTo.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Pickup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Pickup)
- [Source](https://docs.baldursgate3.game/index.php?title=Pickup)
