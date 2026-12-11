### Description

Call to iterate through a character’s tags and trigger an event for every tag with the defined string `_Event`. Will also trigger an event when it completes the iteration with the defined `_FinishEvent`.

### Full Definitions

`call IterateOriginTags((CHARACTER)_Origin, (STRING)_Event, (STRING)_FinishEvent)`

### Example(s)

```
PROC
PROC_GLO_DataGetOriginTags((CHARACTER)_Origin)
AND
DB_Origins(_Origin)
THEN
IterateOriginTags(_Origin, "GLO_OriginTag", "GLO_DataGetOriginTags_Finish");
```

### See Also

- [CharacterTagEvent](../Events/CharacterTagEvent.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IterateOriginTags)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IterateOriginTags)
- [Source](https://docs.baldursgate3.game/index.php?title=IterateOriginTags)
