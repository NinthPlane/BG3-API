### Description

Ensures that whenever any item enters or leaves `_Trigger`, a respective [ItemEnteredTrigger](../Events/ItemEnteredTrigger.md) or [ItemLeftTrigger](../Events/ItemLeftTrigger.md) event is thrown for this trigger/item combination, as well as a respective [TemplateEnteredTrigger](../Events/TemplateEnteredTrigger.md) or [TemplateLeftTrigger](../Events/TemplateLeftTrigger.md) event.

### Further Information

- Unlike with character triggers, registering a trigger for items will not throw [ItemEnteredTrigger](../Events/ItemEnteredTrigger.md)/[TemplateEnteredTrigger](../Events/TemplateEnteredTrigger.md) events for all items already in that trigger.
- Items in a character's inventory do not trigger this event when the character enters/exits the trigger.

### Full Definitions

`call TriggerRegisterForItems((TRIGGER)_Trigger)`

### Example(s)

```
TriggerRegisterForItems(_NestItemSphere);
```

### See Also

- [ItemEnteredTrigger](../Events/ItemEnteredTrigger.md)
- [ItemLeftTrigger](../Events/ItemLeftTrigger.md)
- [TemplateEnteredTrigger](../Events/TemplateEnteredTrigger.md)
- [TemplateLeftTrigger](../Events/TemplateLeftTrigger.md)
- [TriggerUnregisterForItems](TriggerUnregisterForItems.md)
- [TriggerRegisterForCharacter](TriggerRegisterForCharacter.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerRegisterForItems)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerRegisterForItems)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerRegisterForItems)
