### Description

Stops [EnteredTrigger](../Events/EnteredTrigger.md) events from being thrown whenever a player character enters `_Trigger`.

### Further Information

- If you unregister a trigger for a character while the character was inside the trigger and the trigger was previously registered for that character, a [LeftTrigger](../Events/LeftTrigger.md) event will be thrown.
- **Event triggers** are automatically registered for all characters by the engine and should not be manually registered/unregistered.

### Full Definitions

`call TriggerUnregisterForPlayers((TRIGGER)_Trigger)`

### See Also

- [TriggerRegisterForCharacter](TriggerRegisterForCharacter.md)
- [EnteredTrigger](../Events/EnteredTrigger.md)
- [LeftTrigger](../Events/LeftTrigger.md)
- [TriggerRegisterForPlayers](TriggerRegisterForPlayers.md)
- [TriggerUnregisterForCharacter](TriggerUnregisterForCharacter.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerUnregisterForPlayers)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerUnregisterForPlayers)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerUnregisterForPlayers)
