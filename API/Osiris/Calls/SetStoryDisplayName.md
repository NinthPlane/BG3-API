### Description

Set the display name of `_Target` to `_LocalizedTextKey` where `_LocalizedTextKey` is defined in the **Translated Strings Editor**.

### Full Definitions

`call SetStoryDisplayName((GUIDSTRING)_Target, (STRING)_LocalizedTextKey)`

### Example(s)

```
PROC
PROC_UND_PetrifiedDrow_SetDisplayName((CHARACTER)_Creature, (STRING)_DisplayName)
AND
_DisplayName != ""
THEN
SetStoryDisplayName(_Creature, _DisplayName);
```

### See Also

- [GetDisplayName](../Queries/GetDisplayName.md)
- [TemplateGetDisplayString](../Queries/TemplateGetDisplayString.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetStoryDisplayName)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetStoryDisplayName)
- [Source](https://docs.baldursgate3.game/index.php?title=SetStoryDisplayName)
