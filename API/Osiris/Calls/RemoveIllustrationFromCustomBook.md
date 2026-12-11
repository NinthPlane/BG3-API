### Description

Calling `RemoveIllustrationFromCustomBook` removes illustration `_Entryname` from book `_Bookname`

### Full Definitions

`call RemoveIllustrationFromCustomBook((STRING)_Bookname, (STRING)_Entryname)`

### Example(s)

```
PROC
PROC_Gazette_RemoveHeadline((STRING)_IssueToBuild)
AND
DB_Gazette_RemoveHeadline((STRING)_OldHeadline)
AND
DB_Gazette_Illustrations(_OldHeadline, _Image)
THEN
RemoveEntryFromCustomBook(_IssueToBuild, _OldHeadline);
RemoveIllustrationFromCustomBook (_IssueToBuild, _Image);
```

### See Also

- [AddIllustrationToCustomBook](AddIllustrationToCustomBook.md)
- [SetEditionForCustomBook](SetEditionForCustomBook.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveIllustrationFromCustomBook)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveIllustrationFromCustomBook)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveIllustrationFromCustomBook)
