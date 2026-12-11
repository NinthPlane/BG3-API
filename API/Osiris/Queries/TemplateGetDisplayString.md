### Description

Returns a display name `_StringHandle` of an item root template `_ItemTemplate`.

### Full Definitions

`query TemplateGetDisplayString((ITEMROOT)_ItemTemplate, [out](STRING)_StringHandle)`

### Example(s)

```
IF
DialogStarted((DIALOGRESOURCE)_Courier_Dog,_)
AND
QRY_OnlyOnce_Reset("Courier_Dog_SetFetchObject")
AND
DB_Courier_Dog_FetchObject(_ItemTemplate)
AND
QRY_OnlyOnce("Courier_Dog_SetFetchObject")
AND
TemplateGetDisplayString(_ItemTemplate,_StringHandle)
THEN
DialogSetVariableTranslatedString((DIALOGRESOURCE)_Courier_Dog,"Courier_Dog_FetchedItemDescription",_StringHandle);
```

### See Also

- [ResolveTranslatedString](ResolveTranslatedString.md)
- [SetStoryDisplayName](../Calls/SetStoryDisplayName.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateGetDisplayString)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateGetDisplayString)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateGetDisplayString)
