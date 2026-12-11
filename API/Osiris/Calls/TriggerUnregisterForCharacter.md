### Description

Stops [EnteredTrigger](../Events/EnteredTrigger.md) and [LeftTrigger](../Events/LeftTrigger.md) events from being thrown whenever `_Character` enters/leaves `_Trigger`.

### Further Information

- If you unregister a trigger for a character while the character was inside the trigger and the trigger was previously registered for that character, a [LeftTrigger](../Events/LeftTrigger.md) event will be thrown.
- **Event triggers** are automatically registered for all characters (and items) by the engine and should not be manually registered/unregistered.

### Full Definitions

`call TriggerUnregisterForCharacter((TRIGGER)_Trigger, (CHARACTER)_Character)`

### Example(s)

```
IF
FlagSet(_Event_InvitedToCamp, NULL_00000000-0000-0000-0000-000000000000, _)
THEN
TriggerUnregisterForCharacter(_NPCInterruptionBox, _Player_Laezel);
```

### See Also

- [TriggerRegisterForCharacter](TriggerRegisterForCharacter.md)
- [EnteredTrigger](../Events/EnteredTrigger.md)
- [LeftTrigger](../Events/LeftTrigger.md)
- [TriggerRegisterForPlayers](TriggerRegisterForPlayers.md)
- [TriggerUnregisterForPlayers](TriggerUnregisterForPlayers.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerUnregisterForCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerUnregisterForCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerUnregisterForCharacter)
