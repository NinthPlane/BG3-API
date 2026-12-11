### Description

Calling `SetEditionForCustomBook` sets `_Edition` of `_Bookname`.

This edition will get displayed in the name of the book.

### Full Definitions

`call SetEditionForCustomBook((STRING)_Bookname, (INTEGER)_Edition)`

### Example(s)

```
PROC
PROC_Gazette_BuildIssue((INTEGER)_NewIssueNumber)
AND
DB_Gazette_TodaysIssue(_OldIssue)
AND
IntegerToString(_NewIssueNumber, _IssueConcatString)
AND
Concatenate("Gazette_Issue", _IssueConcatString, _IssueToBuild)
THEN
DB_Gazette_TodaysIssue(_IssueToBuild);
NOT DB_Gazette_TodaysIssue(_OldIssue);
PROC_Gazette_ChooseBestHeadline();
PROC_Gazette_AddHeadline(_IssueToBuild);
PROC_Gazette_ChooseBestFooter();
PROC_Gazette_AddFooter(_IssueToBuild);
PROC_Gazette_ChooseBestArticle();
PROC_Gazette_AddArticles(_IssueToBuild);
PROC_Gazette_ChooseBestArticle();
PROC_Gazette_AddArticles(_IssueToBuild);
PROC_Gazette_ChooseBestArticle();
PROC_Gazette_AddArticles(_IssueToBuild);
PROC_Gazette_ChooseBestArticle();
PROC_Gazette_AddArticles(_IssueToBuild);
PROC_Gazette_ChooseBestHeadline();
PROC_Gazette_AddHeadline(_IssueToBuild);
SetEditionForCustomBook(_IssueToBuild, _NewIssueNumber);
```

### See Also

- [AddIllustrationToCustomBook](AddIllustrationToCustomBook.md)
- [RemoveIllustrationFromCustomBook](RemoveIllustrationFromCustomBook.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetEditionForCustomBook)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetEditionForCustomBook)
- [Source](https://docs.baldursgate3.game/index.php?title=SetEditionForCustomBook)
