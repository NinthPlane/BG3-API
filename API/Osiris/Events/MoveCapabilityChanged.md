### Description

Event `MoveCapabilityChanged` gets thrown with `_IsEnabled` 1 when `_Character` is no longer blocked from moving.

Event `MoveCapabilityChanged` gets thrown with `_IsEnabled` 0 when `_Character` is blocked from moving.

### Further Information

Used in low level systemic pipelines that allow scripting to check if a character can move or not.

### Full Definitions

`event MoveCapabilityChanged((CHARACTER)_Character, (INTEGER)_IsEnabled)`

### Example(s)

```
IF
MoveCapabilityChanged(_Character,1)
THEN
NOT DB_Is_EngineBlock_Move(_Character);
```

### See Also

- [InteractionCapabilityChanged](InteractionCapabilityChanged.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MoveCapabilityChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MoveCapabilityChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=MoveCapabilityChanged)
