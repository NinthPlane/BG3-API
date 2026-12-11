### Description

Takes `_TranslatedStringKey` and return a localized text `_TranslatedString` for it.

### Full Definitions

`query ResolveTranslatedString((STRING)_TranslatedStringKey, [out](STRING)_TranslatedString)`

### Example(s)

```
PROC
PROC_GEN_SaveTitle()
AND
ObjectGetTitle(_Orin, _TranslatedStringKey)
AND
ResolveTranslatedString(_TranslatedStringKey, _TranslatedString)
THEN
DB_GEN_SavedTitle(_TranslatedStringKey, _TranslatedString);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ResolveTranslatedString)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ResolveTranslatedString)
- [Source](https://docs.baldursgate3.game/index.php?title=ResolveTranslatedString)
