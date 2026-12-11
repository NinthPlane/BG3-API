### Description

Terminates all dialogs, both automated and interactive ones, in which `_Speaker` is involved.

### Full Definitions

`call DialogRequestStop((GUIDSTRING)_Speaker)`

### Example(s)

```
IF
ScreenFadeDone(_Character, "HAG_UglyTransition")
AND
DB_DialogName((DIALOGRESOURCE)_HAG_ForestIllusion_Illusioncheck_Prep, _ID)
AND
DB_DialogSpeakers(_ID, _Player, _)
THEN
DialogRequestStop(_Player);
```

### See Also

- [DialogRequestStopForDialog](DialogRequestStopForDialog.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogRequestStop)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DialogRequestStop)
- [Source](https://docs.baldursgate3.game/index.php?title=DialogRequestStop)
