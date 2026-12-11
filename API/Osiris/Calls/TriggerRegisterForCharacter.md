### Description

Ensures that whenever `_Character` enters or leaves `_Trigger`, a `EnteredTrigger` or `LeftTrigger` event will be thrown for this trigger/character combination.

### Further Information

- If you register a trigger for a character while the character is currently inside the trigger, a `EnteredTrigger` event will also be thrown. This even holds for characters placed in the editor and triggers registered in the INIT section of a story goal that gets initialized once the `RegionStarted` event for its containing level has executed.
- **Event triggers** are automatically registered for all characters by the engine and should not be manually registered/unregistered.

### Full Definitions

`call TriggerRegisterForCharacter((TRIGGER)_Trigger, (CHARACTER)_Character)`

### See Also

- [EnteredTrigger](../Events/EnteredTrigger.md)
- [LeftTrigger](../Events/LeftTrigger.md)
- [TriggerRegisterForPlayers](TriggerRegisterForPlayers.md)
- [TriggerUnregisterForCharacter](TriggerUnregisterForCharacter.md)
- [TriggerUnregisterForPlayers](TriggerUnregisterForPlayers.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerRegisterForCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerRegisterForCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerRegisterForCharacter)
