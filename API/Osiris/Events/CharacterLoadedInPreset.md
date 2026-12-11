### Description

Event is triggered when character `_Character` from a preset is loaded.

### Full Definitions

`event CharacterLoadedInPreset((CHARACTER)_Character)`

### Example(s)

```
IF
CharacterLoadedInPreset(_Char)
THEN
NOT DB_DoNotFace(_Char);
SetOnStage(_Char,1);
DB_DebugProfileChar(_Char);
PROC_SelectDebugAVATAR(_Char);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterLoadedInPreset)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterLoadedInPreset)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterLoadedInPreset)
