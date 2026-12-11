### Description

Thrown when `_Item` is placed in the `_Trigger` that has been registered for item events.

### Full Definitions

`event ItemEnteredTrigger((ITEM)_Item, (TRIGGER)_Trigger, (GUIDSTRING)_Mover)`

### Example(s)

```
IF
ItemEnteredTrigger((ITEM)_OfferingsChest, _OfferingsZone, _)
THEN
ClearFlag(_State_OfferingsAreGone);
```

### See Also

- [ItemLeftTrigger](ItemLeftTrigger.md)
- [TriggerRegisterForItems](../Calls/TriggerRegisterForItems.md)
- [TriggerUnregisterForItems](../Calls/TriggerUnregisterForItems.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemEnteredTrigger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemEnteredTrigger)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemEnteredTrigger)
