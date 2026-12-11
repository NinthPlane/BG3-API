### Description

This Event fires when a character starts interacting with an item. This triggers before other effects of the interaction happen. E.g. When looting a container, the event fires before the loot window opens, and triggers even if locked.

The event returns what `_Item` was interacted with and what `_Character` did the interaction.

### Full Definitions

`event UseStarted((CHARACTER)_Character, (ITEM)_Item)`

### Example(s)

```
IF
UseStarted(_Player, _Lance_PortalToRoof)
THEN
TeleportTo(_Player, _RooftopTeleportTrigger,"", 0, 1, 1, 1, 1);
```

### See Also

- [UseFinished](UseFinished.md)
- [TemplateUseStarted](TemplateUseStarted.md)
- [TemplateUseFinished](TemplateUseFinished.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UseStarted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UseStarted)
- [Source](https://docs.baldursgate3.game/index.php?title=UseStarted)
