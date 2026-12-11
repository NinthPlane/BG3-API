### Description

Thrown when a character enters a trigger that was registered for it.

### Further Information

If you register a trigger for a character while the character is currently inside the trigger, this event will also be thrown.

### Full Definitions

`event EnteredTrigger((CHARACTER)_Character, (TRIGGER)_Trigger)`

### Example(s)

```
IF
EnteredTrigger((CHARACTER)_Player, (TRIGGER)_DyingAttacker_ADTrigger)
AND
DB_Players(_Player)
THEN
PROC_TryStartAD((DIALOGRESOURCE)_AD, _DyingAttacker);
```

### See Also

- [TriggerRegisterForCharacter](../Calls/TriggerRegisterForCharacter.md)
- [LeftTrigger](LeftTrigger.md)
- [TriggerRegisterForPlayers](../Calls/TriggerRegisterForPlayers.md)
- [TriggerUnregisterForCharacter](../Calls/TriggerUnregisterForCharacter.md)
- [TriggerUnregisterForPlayers](../Calls/TriggerUnregisterForPlayers.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EnteredTrigger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EnteredTrigger)
- [Source](https://docs.baldursgate3.game/index.php?title=EnteredTrigger)
