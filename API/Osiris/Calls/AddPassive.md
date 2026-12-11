### Description

Gives the `_Entity` the specific passive based on the inputted `_PassiveID`.

### Full Definitions

`call AddPassive((GUIDSTRING)_Entity, (STRING)_PassiveID)`

### Example(s)

```
IF
FlagSet((FLAG)_Event_GrantForbiddenKnowledge, _Player, _)
THEN
SetTag(_Player, (TAG)_FORBIDDENKNOWLEDGE);
AddPassive(_Player,"ForbiddenKnowledge_Passive");
```

### See Also

- [RemovePassive](RemovePassive.md)
- [TogglePassive](TogglePassive.md)
- [HasPassive](../Queries/HasPassive.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddPassive)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddPassive)
- [Source](https://docs.baldursgate3.game/index.php?title=AddPassive)
