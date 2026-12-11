### Description

Thrown when an `_Item` is removed from a `_Trigger` that has been registered for item events.

### Full Definitions

`event ItemLeftTrigger((ITEM)_Item, (TRIGGER)_Trigger, (GUIDSTRING)_Mover)`

### Example(s)

```
IF
ItemLeftTrigger(_Bookcase_Painting, _Painting_Button_Trigger, _)
AND
QRY_OnlyOnce("Bookcase_Button_CanInteract")
THEN
SetCanInteract(_Bookcase_Button, 1);
```

### See Also

- [ItemEnteredTrigger](ItemEnteredTrigger.md)
- [TriggerRegisterForItems](../Calls/TriggerRegisterForItems.md)
- [TriggerUnregisterForItems](../Calls/TriggerUnregisterForItems.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemLeftTrigger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemLeftTrigger)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemLeftTrigger)
