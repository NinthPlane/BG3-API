### Description

This event is raised when `_Character` player character is chained to another player character, either via a player action or through [AttachToPartyGroup](../Calls/AttachToPartyGroup.md).

### Further Information

- When chaining a character to a different group, the event DetachedFromPartyGroup event is not guaranteed to arrive before this event.
- You can iterate over `DB_Players` and use `InSamePartyGroup` to check to which player(s) they have been chained.

### Full Definitions

`event AttachedToPartyGroup((CHARACTER)_Character)`

### Example(s)

```
IF
AttachedToPartyGroup(_Character)
AND
IsControlled(_Character, 0)
AND
DB_PartyMembers(_Player)
AND
DB_ShadowCurse_NotPartyProtected(_Player)
AND
InSamePartyGroup(_Player, _Character, 1)
THEN
DB_ShadowCurse_NotPartyProtected(_Character);
```

### See Also

- [DetachedFromPartyGroup](DetachedFromPartyGroup.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AttachedToPartyGroup)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AttachedToPartyGroup)
- [Source](https://docs.baldursgate3.game/index.php?title=AttachedToPartyGroup)
