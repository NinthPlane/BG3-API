### Description

Event that triggers for every iteration of `IterateOriginTags` with the defined string `_Event`.

### Full Definitions

`event CharacterTagEvent((CHARACTER)_Character, (TAG)_Tag, (STRING)_Event)`

### Example(s)

```
// Would trigger for every iteration of IterateOriginTags
IF
CharacterTagEvent(_Origin, _Tag, "GLO_OriginTag")
THEN
DB_OriginTagsAppearance(_Origin,_Tag);
// call that would trigger the above CharacterTagEvent
PROC
PROC_GLO_DataGetOriginTags((CHARACTER)_Origin)
AND
DB_Origins(_Origin)
THEN
IterateOriginTags(_Origin, "GLO_OriginTag", "GLO_DataGetOriginTags_Finish");
```

### See Also

- [IterateOriginTags](../Calls/IterateOriginTags.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterTagEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterTagEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterTagEvent)
