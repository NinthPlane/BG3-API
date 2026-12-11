### Description

Call to iterate through a **TAGCATEGORY** and trigger an event for every tag with the defined string `_Event`. Will also trigger an event when it completes the iteration with the defined `_FinishEvent`.

### Full Definitions

`call IterateTagsCategory((TAGCATEGORY)_Category, (STRING)_Event, (STRING)_FinishEvent)`

### Example(s)

```
PROC
PROC_CheckRaceTags()
THEN
IterateTagsCategory(TAGCATEGORY.Race, "GLO_RaceTag", "GLO_FillRaceTags_Finish");
```

### See Also

- [TagEvent](../Events/TagEvent.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IterateTagsCategory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IterateTagsCategory)
- [Source](https://docs.baldursgate3.game/index.php?title=IterateTagsCategory)
