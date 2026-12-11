### Description

Makes `_Character` automatically to face or not the entities they are addressing to during dialogues specified by `_Value` (0 to face others, 1 to avoid facing others).

Parameters:

- `_Character`: character for which we want to disable facing capabilities.
- `_Value`: boolean to enable or disable them.

### Full Definitions

`call SetDoNotFaceFlag((CHARACTER)_Character, (INTEGER)_Value)`

### Example(s)

```
IF
DB_DoNotFace((GUIDSTRING)_Char)
THEN
SetDoNotFaceFlag((CHARACTER)_Char,1);
DB_CheckDoNotFace(_Char);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetDoNotFaceFlag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetDoNotFaceFlag)
- [Source](https://docs.baldursgate3.game/index.php?title=SetDoNotFaceFlag)
