### Description

Calling `AddIllustrationToCustomBook` adds illustration `_Entryname` to book `_Bookname`

### Full Definitions

`call AddIllustrationToCustomBook((STRING)_Bookname, (STRING)_Entryname)`

### Example(s)

```
PROC
PROC_Gazette_AddHeadline((STRING)_IssueToBuild)
AND
DB_Gazette_BestHeadline((STRING)_BestHeadline, (INTEGER)_BestPriority)
AND
DB_Gazette_Illustrations(_BestHeadline, _Image)
THEN
AddEntryToCustomBook(_IssueToBuild, _BestHeadline);
AddIllustrationToCustomBook(_IssueToBuild, _Image);
DB_Gazette_BestHeadline(_BestHeadline, 0);
DB_Gazette_Articles(_BestHeadline, 0, "Headline");
NOT DB_Gazette_Illustrations(_BestHeadline, _Image);
NOT DB_Gazette_Articles(_BestHeadline, _BestPriority, "Headline");
NOT DB_Gazette_BestHeadline(_BestHeadline, _BestPriority);
```

### See Also

- [RemoveIllustrationFromCustomBook](RemoveIllustrationFromCustomBook.md)
- [SetEditionForCustomBook](SetEditionForCustomBook.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddIllustrationToCustomBook)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddIllustrationToCustomBook)
- [Source](https://docs.baldursgate3.game/index.php?title=AddIllustrationToCustomBook)
