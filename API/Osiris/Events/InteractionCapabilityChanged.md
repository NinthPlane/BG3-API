### Description

Event `InteractionCapabilityChanged` gets thrown with `_IsEnabled` 1 when `_Character` becomes interactable.

Event `InteractionCapabilityChanged` gets thrown with `_IsEnabled` 0 when `_Character` becomes uninteractable.

### Further Information

Used in low level systemic pipelines that allow scripting to check if a character can act or not.

### Full Definitions

`event InteractionCapabilityChanged((CHARACTER)_Character, (INTEGER)_IsEnabled)`

`db DB_CantAct((GUIDSTRING)_Object)`

### Example(s)

```
IF
InteractionCapabilityChanged(_Character,1)
THEN
NOT DB_Is_EngineBlock_Act(_Character);
```

### See Also

- [MoveCapabilityChanged](MoveCapabilityChanged.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+InteractionCapabilityChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=InteractionCapabilityChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=InteractionCapabilityChanged)
