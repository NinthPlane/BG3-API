### Description

Forces a character to replace a character visual element (hair, beard etc.) with another one. These elements can are found in UUID table CharacterCreationSharedVisuals.

### Further Information

The call expects plain UUID.

### Full Definitions

`call AddCustomVisualOverride((CHARACTER)_Character, (GUIDSTRING)_Visual)`

### Example(s)

```
IF
FlagSet(_Shadowheart_Debug_GoodHair, _, _)
THEN
AddCustomVisualOverride((CHARACTER)_Player_ShadowHeart, (GUIDSTRING)e05b0f79-d3af-41eb-b0b2-1164b6f0debf);
AddCustomMaterialOverride((CHARACTER)_Player_ShadowHeart, "831f8c8a-4101-4265-ad55-1a57217d2af7");
```

### See Also

- [RemoveCustomVisualOvirride](RemoveCustomVisualOvirride.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddCustomVisualOverride)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddCustomVisualOverride)
- [Source](https://docs.baldursgate3.game/index.php?title=AddCustomVisualOverride)
