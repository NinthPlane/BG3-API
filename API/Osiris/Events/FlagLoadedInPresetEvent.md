### Description

The event is triggered when flag `_Flag` is loaded for object `_Object` when loading a preset.

### Full Definitions

`event FlagLoadedInPresetEvent((GUIDSTRING)_Object, (FLAG)_Flag)`

### Example(s)

```
IF
FlagLoadedInPresetEvent(_Object, _Flag)
THEN
DB_Debug_PresetFlags(_Object,_Flag);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FlagLoadedInPresetEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=FlagLoadedInPresetEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=FlagLoadedInPresetEvent)
