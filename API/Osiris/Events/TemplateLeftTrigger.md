### Description

Thrown when an `_Item` is removed from a `_Trigger` that has been registered for item events.

### Full Definitions

`event TemplateLeftTrigger((ITEMROOT)_ItemTemplate, (ITEM)_Item, (TRIGGER)_Trigger, (CHARACTER)_Owner, (GUIDSTRING)_Mover)`

### Example(s)

```
IF
TemplateLeftTrigger(_LOOT_Gold, _Item, _NestItemSphere, _, _)
THEN
PROC_GlobalSetFlagAndCache(_State_NoCoinNearby);
TriggerLaunchIterator(_NestItemSphere, "PetBird_CheckGoldCoin", "");
```

### See Also

- [TemplateEnteredTrigger](TemplateEnteredTrigger.md)
- [TriggerRegisterForItems](../Calls/TriggerRegisterForItems.md)
- [TriggerUnregisterForItems](../Calls/TriggerUnregisterForItems.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateLeftTrigger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateLeftTrigger)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateLeftTrigger)
