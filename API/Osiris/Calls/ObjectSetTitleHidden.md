### Description

Hides the title of an `_Object`. `1` for hiding, `0` for showing it again.

### Full Definitions

`call ObjectSetTitleHidden((GUIDSTRING)_Object, (INTEGER)_IsHide)`

### Example(s)

```
PROC
PROC_Orin_RestoreTitle()
AND
DB_Orin_SavedTitle(_TranslatedStringKey, _TranslatedString)
THEN
ObjectSetTitleHidden(_Orin, 0);
PROC
PROC_Orin_ClearTitle()
THEN
ObjectSetTitleHidden(_Orin, 1);
```

### See Also

- [ObjectGetTitle](../Queries/ObjectGetTitle.md)
- [ObjectSetTitle](ObjectSetTitle.md)
- [SetStoryDisplayName](SetStoryDisplayName.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ObjectSetTitleHidden)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ObjectSetTitleHidden)
- [Source](https://docs.baldursgate3.game/index.php?title=ObjectSetTitleHidden)
