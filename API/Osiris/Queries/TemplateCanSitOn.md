### Description

Despite its name, this query checks if `_ItemTemplate` is a template that has sockets for a character to either sit, lie or constrain on it.

- Notably it does not check for the Standing type of repose, which was added later and this query was not updated to support it

Parameters:

- `_ItemTemplate`: Template that is queried
- `_Bool`: Outputted result - `1` for true, `0` for false

### Full Definitions

`query TemplateCanSitOn((ITEMROOT)_ItemTemplate, [out](INTEGER)_Bool)`

### Example(s)

```
IF
ItemEnteredTrigger(_Item, _ExampleTrigger, _)
AND
GetTemplate(_Item, _ItemTemplate)
AND
TemplateCanSitOn((ITEMROOT)_ItemTemplate, 1)
THEN
Use(_ExampleCharacter, _Item, 1, 1, "Example_RestedOnObject");
```

### See Also

- [ReposeAdded](../Events/ReposeAdded.md)
- [ReposeRemoved](../Events/ReposeRemoved.md)
- [EndRepose](../Calls/EndRepose.md)
- [SitOnGround](../Calls/SitOnGround.md)
- [LieOnGround](../Calls/LieOnGround.md)
- [SitOnEntity](../Calls/SitOnEntity.md)
- [LieOnEntity](../Calls/LieOnEntity.md)
- [StandOnEntity](../Calls/StandOnEntity.md)
- [IsReposed](IsReposed.md)
- [IsReposedSitting](IsReposedSitting.md)
- [IsReposedLying](IsReposedLying.md)
- [IsReposedStanding](IsReposedStanding.md)
- [IsReposedConstrained](IsReposedConstrained.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateCanSitOn)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateCanSitOn)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateCanSitOn)
