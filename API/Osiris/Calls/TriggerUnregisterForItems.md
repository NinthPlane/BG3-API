### Description

Stops the generation of item(template) entered/left events for `_Trigger`.

Stops [ItemEnteredTrigger](../Events/ItemEnteredTrigger.md), [ItemLeftTrigger](../Events/ItemLeftTrigger.md), [TemplateEnteredTrigger](../Events/TemplateEnteredTrigger.md) or [TemplateLeftTrigger](../Events/TemplateLeftTrigger.md) events from throwing whenever an item enters/leaves `_Trigger`.

### Further Information

Unlike with character triggers, unregistering a trigger for items will not throw [ItemLeftTrigger](../Events/ItemLeftTrigger.md)/[TemplateLeftTrigger](../Events/TemplateLeftTrigger.md) events for all items already in that trigger.

### Full Definitions

`call TriggerUnregisterForItems((TRIGGER)_Trigger)`

### Example(s)

```
IF
StatusRemoved(_Player_Karlach, "ORI_KARLACH_ENRAGE", _, _)
THEN
TriggerUnregisterForItems(_PaladinsOfTyr_TollHouse);
```

### See Also

- [ItemEnteredTrigger](../Events/ItemEnteredTrigger.md)
- [ItemLeftTrigger](../Events/ItemLeftTrigger.md)
- [TriggerRegisterForItems](TriggerRegisterForItems.md)
- [TriggerUnregisterForCharacter](TriggerUnregisterForCharacter.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerUnregisterForItems)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerUnregisterForItems)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerUnregisterForItems)
