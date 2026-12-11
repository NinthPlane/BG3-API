### Description

Event that triggers for every iteration of `IterateTagsCategory` with the defined string `_Event`.

### Full Definitions

`event TagEvent((TAG)_Tag, (STRING)_Event)`

### Example(s)

```
IF
TagEvent(_Tag,"GLO_RaceTag")
AND
NOT DB_RaceTags(_Tag,_)
AND
NOT DB_RaceTags(_,_Tag)
AND
NOT DB_RaceTags_NoREALLY(_Tag)
AND
GUIDToString(_Tag,_TagStr)
AND
Concatenate("Tag in Race category is not in DB_RaceTags: ",_TagStr,_Str)
THEN
DebugBreak(_Str);
// This PROC of IterateTagsCategory will trigger the above event.
PROC
PROC_CheckRaceTags()
THEN
IterateTagsCategory(TAGCATEGORY.Race,"GLO_RaceTag","GLO_FillRaceTags_Finish");
```

### See Also

- [IterateTagsCategory](../Calls/IterateTagsCategory.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TagEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TagEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=TagEvent)
