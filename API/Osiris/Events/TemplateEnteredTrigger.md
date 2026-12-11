### Description

Thrown when an `_ItemTemplate` is placed in a `_Trigger` that has been registered for item events.

### Full Definitions

`event TemplateEnteredTrigger((ITEMROOT)_ItemTemplate, (ITEM)_Item, (TRIGGER)_Trigger, (CHARACTER)_Owner, (GUIDSTRING)_Mover)`

### Example(s)

```
IF
TemplateEnteredTrigger(_LOOT_Gold, _Item, _NestItemSphere, _, _)
AND
DB_GlobalFlag(_State_NoCoinNearby)
THEN
PROC_GlobalClearFlagAndCache(_State_NoCoinNearby);
```

### See Also

- [TemplateLeftTrigger](TemplateLeftTrigger.md)
- [TriggerRegisterForItems](../Calls/TriggerRegisterForItems.md)
- [TriggerUnregisterForItems](../Calls/TriggerUnregisterForItems.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateEnteredTrigger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateEnteredTrigger)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateEnteredTrigger)
