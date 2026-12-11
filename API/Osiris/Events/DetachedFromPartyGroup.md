### Description

This event is raised when `_Character` player character is unchained from another player character, either via a player action or through DetachFromPartyGroup.

### Further Information

When chaining a character to a different group, this event is not guaranteed to arrive before the [AttachedToPartyGroup](AttachedToPartyGroup.md) event.

### Full Definitions

`event DetachedFromPartyGroup((CHARACTER)_Character)`

### Example(s)

```
IF
DetachedFromPartyGroup(_Character)
AND
IsControlled(_Character, 0)
AND
NOT QRY_IsNotAloneInPartyGroup(_Character)
THEN
DB_ShadowCurse_NotPartyProtected(_Character);
```

### See Also

- [AttachedToPartyGroup](AttachedToPartyGroup.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DetachedFromPartyGroup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DetachedFromPartyGroup)
- [Source](https://docs.baldursgate3.game/index.php?title=DetachedFromPartyGroup)
