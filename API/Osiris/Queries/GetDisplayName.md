### Description

Returns a translated string key `_TranslatedStringKey` for `_Target`.

### Further Information

Afterwards `_TranslatedKeyString` could be used with:

- [ResolveTranslatedString](ResolveTranslatedString.md)
- [DialogSetVariableTranslatedString](../Calls/DialogSetVariableTranslatedString.md)

### Full Definitions

`query GetDisplayName((GUIDSTRING)_Target, [out](STRING)_TranslatedStringKey)`

### Example(s)

```
PROC
PROC_Jergal_SetDialogVariables((DIALOGRESOURCE)_Dialog)
AND
DB_Jergal_DeadPlayers(_Player, _Variable, _, _)
AND
GetDisplayName(_Player, _TranslatedStringKey)
THEN
DialogSetVariableTranslatedString(_Dialog, _Variable, _TranslatedStringKey);
```

### See Also

- [ResolveTranslatedString](ResolveTranslatedString.md)
- [DialogSetVariableTranslatedString](../Calls/DialogSetVariableTranslatedString.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetDisplayName)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetDisplayName)
- [Source](https://docs.baldursgate3.game/index.php?title=GetDisplayName)
