### Description

Returns a translated string key `_TranslatedStringKey` for `_Target`’s title.

### Further Information

Afterwards `_TranslatedStringKey` could be used with [ResolveTranslatedString](ResolveTranslatedString.md).

### Full Definitions

`query ObjectGetTitle((GUIDSTRING)_Object, [out](STRING)_TranslatedStringKey)`

### Example(s)

```
PROC
PROC_Orin_SaveTitle()
AND
ObjectGetTitle(_Orin, _TranslatedStringKey)
AND
ResolveTranslatedString(_TranslatedStringKey, _TranslatedString)
THEN
DB_Orin_SavedTitle(_TranslatedStringKey, _TranslatedString);
```

### See Also

- [ObjectSetTitleHidden](../Calls/ObjectSetTitleHidden.md)
- [ObjectSetTitle](../Calls/ObjectSetTitle.md)
- [SetStoryDisplayName](../Calls/SetStoryDisplayName.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ObjectGetTitle)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ObjectGetTitle)
- [Source](https://docs.baldursgate3.game/index.php?title=ObjectGetTitle)
