### Description

Thrown when a character leaves a trigger that was registered for it.

### Further Information

If you unregister a trigger for a character while the character was inside the trigger and the trigger was registered for that character, this event will also be thrown.

If a character dies while it is in a trigger that is registered for it, this event will *NOT* be thrown.

### Full Definitions

`event LeftTrigger((CHARACTER)_Character, (TRIGGER)_Trigger)`

### Example(s)

```
IF
LeftTrigger(_Char, _SlowZone)
AND
IsTagged(_Char, ILLITHID, 1)
AND
DB_GLO_Brainquakes_SlowZone(_ID, _SlowZone, _VB)
THEN
RemoveStatus(_Char, "SLOW", NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [TriggerRegisterForCharacter](../Calls/TriggerRegisterForCharacter.md)
- [EnteredTrigger](EnteredTrigger.md)
- [TriggerRegisterForPlayers](../Calls/TriggerRegisterForPlayers.md)
- [TriggerUnregisterForCharacter](../Calls/TriggerUnregisterForCharacter.md)
- [TriggerUnregisterForPlayers](../Calls/TriggerUnregisterForPlayers.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LeftTrigger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LeftTrigger)
- [Source](https://docs.baldursgate3.game/index.php?title=LeftTrigger)
