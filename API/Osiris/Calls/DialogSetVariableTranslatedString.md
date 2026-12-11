### Description

Sets a translated string type dialog variable with identifier `_Variable` to `_Value` for any instance of dialog `_Dialog`. This will work if this call is executed before that dialog starts.

### Further Information

The given `_Variable` needs to correlate to a string version of a dialog variable GUID, e.g. “GEN\_CheckMagicPocketGold\_6057ad05-9492-4630-9f0a-be548b134c54“. Unlike that variable, it needs to be defined as a “TranslatedString“ type in the dialog editor’s dialog variables editor (under the “Tools” menu).

### Full Definitions

`call DialogSetVariableTranslatedString((DIALOGRESOURCE)_Dialog, (STRING)_Variable, (STRING)_StringHandleValue)`

### Example(s)

```
IF
DialogStarted(_Dialog,_InstanceID)
THEN
DialogSetVariableTranslatedString(_Dialog,"_TranslatedStringVariable","TranslatedStringKey");
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogSetVariableTranslatedString)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DialogSetVariableTranslatedString)
- [Source](https://docs.baldursgate3.game/index.php?title=DialogSetVariableTranslatedString)
