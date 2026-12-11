### Description

Returns the amount of characters in the `_Trigger` whose root template matches `_ItemTemplate`.

Return Values:

- `_Count`: The amount of characters found.

### Further Information

The `_Count` can be 0 - then no one was found.

### Full Definitions

`query CharacterTemplatesInTrigger((CHARACTERROOT)_ItemTemplate, (TRIGGER)_Trigger, [out](INTEGER)_Count)`

### Example(s)

```
...
AND
GetTemplate(_Character, _CharacterTemplate)
AND
CharacterTemplatesInTrigger(_CharacterTemplate, (TRIGGER)_DevilishOx_SafetyPos, _Count)
AND
_Count > 0
THEN
...
```

### See Also

- [GetTemplate](GetTemplate.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterTemplatesInTrigger)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterTemplatesInTrigger)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterTemplatesInTrigger)
